import { MotionProvider } from './context/MotionContext'
import { SplashScreen } from './components/animations/SplashScreen'
import { CustomCursor } from './components/animations/CustomCursor'
import { AppRoutes } from './routes/AppRoutes'

export default function App() {
  return (
    <MotionProvider>
      <SplashScreen />
      <CustomCursor />
      <AppRoutes />
    </MotionProvider>
  )
}
