import { Box, Toolbar } from "@mui/material";
import Sidebar, { SIDEBAR_WIDTH } from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import AuthEventListener from "@/components/AuthEventListener";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <AuthEventListener />
      <Sidebar />
      <Header />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: `calc(100% - ${SIDEBAR_WIDTH}px)`,
          bgcolor: "background.default",
        }}
      >
        <Toolbar />
        <Box sx={{ p: 3 }}>{children}</Box>
      </Box>
    </Box>
  );
}
