// src/theme.ts
import { extendTheme } from "@chakra-ui/react"

const theme = extendTheme({
  colors: {
    brand: {
      50: "#e6f7ff",
      100: "#b3e5ff",
      200: "#80d4ff",
      300: "#4dc2ff",
      400: "#1ab0ff",
      500: "#0090e6", // הצבע העיקרי
      600: "#0073b4",
      700: "#005382",
      800: "#003551",
      900: "#001620",
    },
  },
  radii: {
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px",
    full: "9999px",
  },
  components: {
    Button: {
      defaultProps: {
        colorScheme: "brand", // ברירת מחדל לכל הכפתורים
      },
    },
    Badge: {
      defaultProps: {
        colorScheme: "brand", // ברירת מחדל לכל ה-Badge
      },
    },
    Card: {
      defaultProps: {
        borderRadius: "lg", // שימוש ברדיוס עגלגל
      },
    },
  },
})

export default theme
