import { devops_sidebar } from '../constants/navigation'
import AppLayout from './AppLayout'

function DevOpsLayout() {
  const routeTitles = {
    '/devops/portal': 'DevOps Portal',
    '/devops/experience': 'Experience Preview',
    '/devops/visual-lab': 'Visual Lab',
  }

  return (
    <AppLayout
      sidebarItems={devops_sidebar}
      routeTitles={routeTitles}
      defaultTitle="DevOps Portal"
      bgColor="bg-white"
    />
  )
}

export default DevOpsLayout
