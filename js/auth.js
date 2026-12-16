
import { supabase } from "./supabase.js";

const form = document.getElementById("loginForm");
const message = document.getElementById("loginMessage");
const button = document.getElementById("loginButton");

if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    button.disabled = true;
    message.textContent = "Перевірка даних...";

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {
      const { data, error } =
        await supabase.auth.signInWithPassword({
          email,
          password
        });

      if (error) throw error;

      if (!data.user) {
        throw new Error("Не вдалося визначити користувача.");
      }

      const { data: profile, error: profileError } =
        await supabase
          .from("profiles")
          .select("role")
          .eq("id", data.user.id)
          .single();

      if (profileError || profile?.role !== "admin") {
        await supabase.auth.signOut();
        throw new Error(
          "Цей обліковий запис не має прав адміністратора."
        );
      }

      message.textContent = "Вхід успішний!";
      location.replace("dashboard.html");

    } catch (error) {
      message.textContent =
        error.message || "Не вдалося увійти.";
    } finally {
      button.disabled = false;
    }
  });
}
