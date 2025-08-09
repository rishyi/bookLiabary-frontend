import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "../src/index.css"
import { RouterProvider } from "react-router-dom"
import router from "./router.tsx"
;
import {AuthProvider} from "./context/AuthProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
      <AuthProvider>
          <RouterProvider router={router} />
      </AuthProvider>

  </StrictMode>
)
