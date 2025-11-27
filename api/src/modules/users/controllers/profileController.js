/**
 * Profile Controller Factory
 * 
 * Creates profile CRUD controller with injected dependencies
 * 
 * @param {Object} deps - Dependencies
 * @param {Object} deps.UserModel - Mongoose User model
 * @returns {Object} Controller methods
 */
export function createProfileController({ UserModel }) {
  /**
   * Fetch user profile
   * Requires authentication via req.user
   */
  async function fetchUserProfile(req, res) {
    try {
      const user = req.user;
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      const profile = {
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        isEmailVerified: user.isEmailVerified,
        role: user.role,
        country: user.country,
        company: user.company,
        timeZone: user.timeZone,
        bio: user.bio,
        username: user.username,
        subscription: user.subscription,
        profilePicture: user.profilePicture,
      };

      return res.status(200).json(profile);
    } catch (error) {
      console.error('Error fetching user profile:', error.message);
      return res.status(500).json({ error: error.message });
    }
  }

  /**
   * Update user profile
   * Requires authentication via req.user
   */
  async function updateUserProfile(req, res) {
    try {
      const allowedUpdates = [
        'firstName',
        'lastName',
        'role',
        'country',
        'timeZone',
        'bio',
        'username',
        'company',
        'profilePicture',
      ];

      let updatedFields = {};

      Object.keys(req.body).forEach((key) => {
        if (allowedUpdates.includes(key)) {
          updatedFields[key] = req.body[key];
        }
      });

      if (Object.keys(updatedFields).length === 0) {
        return res.status(400).json({ error: 'No valid fields to update' });
      }

      const user = req.user;

      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      // Check for duplicate username
      let usernameError = null;
      if (updatedFields.username && user.username !== updatedFields.username) {
        const existingUsernameUser = await UserModel.findOne({ username: updatedFields.username });
        if (existingUsernameUser) {
          delete updatedFields.username;
          usernameError = 'Username already exists';
        }
      }

      const updatedUser = await UserModel.findByIdAndUpdate(
        req.user._id,
        updatedFields,
        {
          new: true,
          runValidators: true,
        }
      );

      if (usernameError) {
        return res.status(400).json({
          error: usernameError,
          message: 'Other fields updated successfully',
          user: updatedUser,
        });
      }

      return res.status(200).json(updatedUser);
    } catch (error) {
      console.error('Error updating user profile:', error.message);
      return res.status(500).json({ error: error.message });
    }
  }

  return {
    fetchUserProfile,
    updateUserProfile,
  };
}

export default createProfileController;

