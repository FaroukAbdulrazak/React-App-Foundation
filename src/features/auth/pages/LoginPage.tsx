import {
  Avatar,
  Box,
  Container,
  FormControlLabel,
  Paper,
  TextField,
  Typography,
  Checkbox,
  Button,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { useLoginForm } from "../hooks/useLoginForm";
import { login } from "../services/auth.service";
import { useAuthStore } from "@/app/store/auth.store";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LoginFormData } from "../schemas/login.schema";

const LoginPage = () => {
  const { register, handleSubmit, formState } = useLoginForm();
  const { setToken } = useAuthStore();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const onSubmit = async (data: LoginFormData) => {
    try {
      const res = await login(data);
      setToken(res.data.token);
      navigate("/dashboard");
    } catch (err) {
      console.error(err, 'err')
      alert("Login failed");
    }
  };

  return (
    // <div className="max-w-md mx-auto mt-20 p-6 border rounded shadow">
    //   <h1 className="text-2xl font-bold mb-4">{t("login")}</h1>
    //   <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
    //     <TextField label={t("email")} {...register("email")} />
    //     <TextField label={t("password")} type="password" {...register("password")} />
    //     <Button variant="contained" type="submit" disabled={formState.isSubmitting}>
    //       {t("submit")}
    //     </Button>
    //   </form>
    // </div>
    <Container maxWidth="xs">
      <Paper elevation={10} sx={{ marginTop: 8, padding: 2 }}>
        <Avatar
          sx={{
            mx: "auto",
            bgcolor: "secondary.main",
            textAlign: "center",
            mb: 1,
          }}
        >
          <LockOutlinedIcon />
        </Avatar>
        <Typography component="h1" variant="h5" className="pb-4" sx={{ textAlign: "center" }}>
          {t("login")}
        </Typography>
        <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate sx={{ mt: 1 }}>
          <TextField
            placeholder="Enter username"
            label={t("email")} 
            {...register("email")}
            fullWidth
            required
            autoFocus
            sx={{ mb: 2 }}
          />
          <TextField
            placeholder="Enter password"
            label={t("password")} 
            type="password" 
            {...register("password")}
            fullWidth
            required
          />
          <FormControlLabel
            control={<Checkbox value="remember" color="primary" />}
            label={t("remember_me")} 
            className="my-4"
          />
          <Button type="submit" variant="contained" disabled={formState.isSubmitting} fullWidth sx={{ mt: 1 }}>
            {t("login")}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default LoginPage;
