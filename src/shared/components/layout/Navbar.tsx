import { Button } from "@mui/material";
import { useAuthStore } from "@/app/store/auth.store";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

export const Navbar = () => {
  const { token, logout } = useAuthStore();
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const toggleLanguage = () => i18n.changeLanguage(i18n.language === "en" ? "ar" : "en");

  return (
    <nav>
      <div className="bg-blue-500 text-white p-4 flex justify-between items-center">
        <div className="text-xl font-bold">React App Foundation</div>
        <div className="flex items-center gap-4">
          <Button variant="contained" color="secondary" size="small" className="text-[10px]" onClick={toggleLanguage}>
            {i18n.language === "en" ? "AR" : "EN"}
          </Button>
          {token ? (
            <Button
              variant="outlined"
              color="inherit"
              onClick={() => {
                logout();
                navigate("/login");
              }}
            >
              {t("logout")}
            </Button>
          ) : null}
        </div>
      </div>
    </nav>
  );
};
