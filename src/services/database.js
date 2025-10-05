// Database service for Supabase integration
// TODO: Implement all database operations with proper error handling

import { supabase } from '../supabase/client';

// ============================================================================
// PROFILES & AUTHENTICATION
// ============================================================================

export const profileService = {
  // Get user profile
  async getProfile(userId) {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching profile:', error);
      throw error;
    }
  },

  // Update user profile
  async updateProfile(userId, updates) {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', userId)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
    }
  },

  // Get all users (admin only)
  async getAllUsers() {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  },

  // Update user role/status
  async updateUserAccess(userId, role, status, permissions) {
    try {
      const updates = { role, status, updated_at: new Date().toISOString() };
      
      const { data, error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', userId)
        .select()
        .single();
      
      if (error) throw error;

      // Update permissions if provided
      if (permissions) {
        await this.updateUserPermissions(userId, permissions);
      }

      return data;
    } catch (error) {
      console.error('Error updating user access:', error);
      throw error;
    }
  },

  // Update user permissions
  async updateUserPermissions(userId, permissions) {
    try {
      // First, remove existing permissions
      await supabase
        .from('user_permissions')
        .delete()
        .eq('user_id', userId);

      // Then add new permissions
      if (permissions.length > 0) {
        const permissionRecords = permissions.map(permission => ({
          user_id: userId,
          permission,
          granted_at: new Date().toISOString()
        }));

        const { error } = await supabase
          .from('user_permissions')
          .insert(permissionRecords);

        if (error) throw error;
      }
    } catch (error) {
      console.error('Error updating permissions:', error);
      throw error;
    }
  }
};

// ============================================================================
// RESOURCES & HANDBOOKS
// ============================================================================

export const resourceService = {
  // Get all resources for a user's role
  async getResources(userRole) {
    try {
      const { data, error } = await supabase
        .from('resources')
        .select('*')
        .contains('audience', [userRole])
        .eq('is_active', true)
        .order('uploaded_at', { ascending: false });
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching resources:', error);
      throw error;
    }
  },

  // Upload new resource (admin only)
  async uploadResource(resourceData) {
    try {
      const { data, error } = await supabase
        .from('resources')
        .insert([{
          ...resourceData,
          uploaded_at: new Date().toISOString()
        }])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error uploading resource:', error);
      throw error;
    }
  },

  // Mark resource as completed
  async completeResource(resourceId, userId) {
    try {
      const { data, error } = await supabase
        .from('resource_completions')
        .upsert([{
          resource_id: resourceId,
          user_id: userId,
          completed_at: new Date().toISOString(),
          status: 'completed'
        }])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error completing resource:', error);
      throw error;
    }
  },

  // Get user's completed resources
  async getCompletedResources(userId) {
    try {
      const { data, error } = await supabase
        .from('resource_completions')
        .select(`
          *,
          resources (*)
        `)
        .eq('user_id', userId);
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching completed resources:', error);
      throw error;
    }
  }
};

// ============================================================================
// CONTRACTS
// ============================================================================

export const contractService = {
  // Get contracts for user's role
  async getContracts(userRole) {
    try {
      const { data, error } = await supabase
        .from('contracts')
        .select('*')
        .contains('audience', [userRole])
        .eq('status', 'active')
        .order('uploaded_at', { ascending: false });
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching contracts:', error);
      throw error;
    }
  },

  // Sign contract
  async signContract(contractId, userId, signature) {
    try {
      const { data, error } = await supabase
        .from('contract_acceptances')
        .insert([{
          contract_id: contractId,
          user_id: userId,
          signature,
          accepted_at: new Date().toISOString(),
          device_fingerprint: navigator.userAgent,
          ip_address: await this.getClientIP()
        }])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error signing contract:', error);
      throw error;
    }
  },

  // Get user's signed contracts
  async getSignedContracts(userId) {
    try {
      const { data, error } = await supabase
        .from('contract_acceptances')
        .select(`
          *,
          contracts (*)
        `)
        .eq('user_id', userId);
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching signed contracts:', error);
      throw error;
    }
  },

  // Helper to get client IP (placeholder)
  async getClientIP() {
    // TODO: Implement proper IP detection
    return '127.0.0.1';
  }
};

// ============================================================================
// CRM - STUDENTS & TUTORS
// ============================================================================

export const crmService = {
  // Students
  async getStudents(tutorId = null) {
    try {
      let query = supabase
        .from('students')
        .select('*')
        .order('created_at', { ascending: false });

      if (tutorId) {
        query = query.eq('assigned_tutor_id', tutorId);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching students:', error);
      throw error;
    }
  },

  async createStudent(studentData) {
    try {
      const { data, error } = await supabase
        .from('students')
        .insert([{
          ...studentData,
          created_at: new Date().toISOString()
        }])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error creating student:', error);
      throw error;
    }
  },

  async updateStudentStatus(studentId, status) {
    try {
      const { data, error } = await supabase
        .from('students')
        .update({ 
          status,
          last_contact: new Date().toISOString()
        })
        .eq('id', studentId)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error updating student status:', error);
      throw error;
    }
  },

  // Tutors
  async getTutors() {
    try {
      const { data, error } = await supabase
        .from('tutors')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching tutors:', error);
      throw error;
    }
  },

  async createTutor(tutorData) {
    try {
      const { data, error } = await supabase
        .from('tutors')
        .insert([{
          ...tutorData,
          created_at: new Date().toISOString()
        }])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error creating tutor:', error);
      throw error;
    }
  },

  async updateTutorStatus(tutorId, status) {
    try {
      const { data, error } = await supabase
        .from('tutors')
        .update({ 
          status,
          last_contact: new Date().toISOString()
        })
        .eq('id', tutorId)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error updating tutor status:', error);
      throw error;
    }
  }
};

// ============================================================================
// SESSIONS & JOBS
// ============================================================================

export const sessionService = {
  // Get sessions for user
  async getSessions(userId, userRole) {
    try {
      let query;
      
      if (userRole === 'tutor') {
        query = supabase
          .from('sessions')
          .select(`
            *,
            jobs (*),
            students (*)
          `)
          .eq('tutor_id', userId);
      } else if (userRole === 'student') {
        query = supabase
          .from('sessions')
          .select(`
            *,
            jobs (*),
            profiles!sessions_tutor_id_fkey (*)
          `)
          .eq('student_id', userId);
      } else {
        // Admin - get all sessions
        query = supabase
          .from('sessions')
          .select(`
            *,
            jobs (*),
            students (*),
            profiles!sessions_tutor_id_fkey (*)
          `);
      }

      const { data, error } = await query.order('start_time', { ascending: false });
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching sessions:', error);
      throw error;
    }
  },

  // Create new session
  async createSession(sessionData) {
    try {
      const { data, error } = await supabase
        .from('sessions')
        .insert([{
          ...sessionData,
          created_at: new Date().toISOString()
        }])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error creating session:', error);
      throw error;
    }
  },

  // Update session status
  async updateSessionStatus(sessionId, status, notes = null) {
    try {
      const updates = { 
        status,
        updated_at: new Date().toISOString()
      };

      if (notes) updates.notes = notes;
      if (status === 'completed') updates.completed_at = new Date().toISOString();

      const { data, error } = await supabase
        .from('sessions')
        .update(updates)
        .eq('id', sessionId)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error updating session status:', error);
      throw error;
    }
  },

  // Get jobs for user
  async getJobs(userId, userRole) {
    try {
      let query = supabase
        .from('jobs')
        .select(`
          *,
          students (*),
          profiles!jobs_tutor_id_fkey (*)
        `);

      if (userRole === 'tutor') {
        query = query.eq('tutor_id', userId);
      }

      const { data, error } = await query.order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching jobs:', error);
      throw error;
    }
  }
};

// ============================================================================
// NOTES SYSTEM
// ============================================================================

export const notesService = {
  // Get notes for user
  async getNotes(userId, userRole) {
    try {
      let query = supabase
        .from('notes')
        .select(`
          *,
          students (*),
          profiles!notes_author_id_fkey (*)
        `);

      if (userRole === 'tutor') {
        query = query.eq('author_id', userId);
      }

      const { data, error } = await query.order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching notes:', error);
      throw error;
    }
  },

  // Create new note
  async createNote(noteData) {
    try {
      const { data, error } = await supabase
        .from('notes')
        .insert([{
          ...noteData,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error creating note:', error);
      throw error;
    }
  },

  // Update note
  async updateNote(noteId, updates) {
    try {
      const { data, error } = await supabase
        .from('notes')
        .update({
          ...updates,
          updated_at: new Date().toISOString()
        })
        .eq('id', noteId)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error updating note:', error);
      throw error;
    }
  },

  // Delete note
  async deleteNote(noteId) {
    try {
      const { error } = await supabase
        .from('notes')
        .delete()
        .eq('id', noteId);
      
      if (error) throw error;
    } catch (error) {
      console.error('Error deleting note:', error);
      throw error;
    }
  }
};

// ============================================================================
// COMMUNICATION PLATFORM
// ============================================================================

export const communicationService = {
  // Get messages for user
  async getMessages(userId) {
    try {
      const { data, error } = await supabase
        .from('messages')
        .select(`
          *,
          profiles!messages_from_id_fkey (*),
          profiles!messages_to_id_fkey (*)
        `)
        .or(`from_id.eq.${userId},to_id.eq.${userId}`)
        .order('sent_at', { ascending: false });
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching messages:', error);
      throw error;
    }
  },

  // Send message
  async sendMessage(messageData) {
    try {
      const { data, error } = await supabase
        .from('messages')
        .insert([{
          ...messageData,
          sent_at: new Date().toISOString()
        }])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error sending message:', error);
      throw error;
    }
  },

  // Mark message as read
  async markAsRead(messageId) {
    try {
      const { data, error } = await supabase
        .from('messages')
        .update({ 
          status: 'read',
          read_at: new Date().toISOString()
        })
        .eq('id', messageId)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error marking message as read:', error);
      throw error;
    }
  },

  // Get email templates
  async getEmailTemplates() {
    try {
      const { data, error } = await supabase
        .from('email_templates')
        .select('*')
        .order('usage_count', { ascending: false });
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching email templates:', error);
      throw error;
    }
  },

  // Use email template (increment usage count)
  async useEmailTemplate(templateId) {
    try {
      const { data, error } = await supabase
        .from('email_templates')
        .update({ 
          usage_count: supabase.raw('usage_count + 1'),
          last_used: new Date().toISOString()
        })
        .eq('id', templateId)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error using email template:', error);
      throw error;
    }
  }
};

// ============================================================================
// TRANSPARENCED GUIDE
// ============================================================================

export const guideService = {
  // Get guide modules
  async getGuideModules() {
    try {
      const { data, error } = await supabase
        .from('guide_modules')
        .select(`
          *,
          guide_steps (*)
        `)
        .eq('is_active', true)
        .order('created_at', { ascending: true });
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching guide modules:', error);
      throw error;
    }
  },

  // Get guide steps for a module
  async getGuideSteps(moduleId) {
    try {
      const { data, error } = await supabase
        .from('guide_steps')
        .select('*')
        .eq('module_id', moduleId)
        .order('step_number', { ascending: true });
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching guide steps:', error);
      throw error;
    }
  },

  // Complete guide step
  async completeGuideStep(moduleId, stepId, userId) {
    try {
      const { data, error } = await supabase
        .from('guide_completions')
        .insert([{
          module_id: moduleId,
          step_id: stepId,
          user_id: userId,
          completed_at: new Date().toISOString()
        }])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error completing guide step:', error);
      throw error;
    }
  },

  // Get user's completed guide steps
  async getCompletedSteps(userId) {
    try {
      const { data, error } = await supabase
        .from('guide_completions')
        .select(`
          *,
          guide_modules (*),
          guide_steps (*)
        `)
        .eq('user_id', userId);
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching completed steps:', error);
      throw error;
    }
  }
};

// ============================================================================
// AUDIT LOGGING
// ============================================================================

export const auditService = {
  // Log user action
  async logAction(action, description, metadata = null) {
    try {
      const { data, error } = await supabase
        .from('audit_logs')
        .insert([{
          user_id: (await supabase.auth.getUser()).data.user?.id,
          action,
          description,
          metadata,
          created_at: new Date().toISOString()
        }])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error logging action:', error);
      // Don't throw error for audit logging failures
    }
  }
};

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

export const dbUtils = {
  // Handle Supabase errors
  handleError(error, context) {
    console.error(`Database error in ${context}:`, error);
    
    // Log to audit service
    auditService.logAction('DATABASE_ERROR', `Error in ${context}`, {
      error: error.message,
      code: error.code
    });

    // Return user-friendly error message
    if (error.code === 'PGRST116') {
      return 'Record not found';
    } else if (error.code === '23505') {
      return 'Record already exists';
    } else if (error.code === '23503') {
      return 'Referenced record not found';
    } else {
      return 'An unexpected error occurred';
    }
  },

  // Format date for Supabase
  formatDate(date) {
    return new Date(date).toISOString();
  },

  // Check if user has permission
  async hasPermission(userId, permission) {
    try {
      const { data, error } = await supabase
        .from('user_permissions')
        .select('permission')
        .eq('user_id', userId)
        .eq('permission', permission)
        .single();
      
      return !error && data;
    } catch (error) {
      return false;
    }
  }
};

// Export all services
export default {
  profileService,
  resourceService,
  contractService,
  crmService,
  sessionService,
  notesService,
  communicationService,
  guideService,
  auditService,
  dbUtils
};



