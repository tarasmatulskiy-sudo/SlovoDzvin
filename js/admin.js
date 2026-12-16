```javascript
import { supabase } from "./supabase.js";

// Перевірка доступу адміністратора
export async function requireAdmin() {
  try {
    const {
      data: { user },
      error
    } = await supabase.auth.getUser();

    if (error || !user) {
      location.replace("login.html");
      return null;
    }

    const { data: profile, error: profileError } =
      await supabase
        .from("profiles")
        .select("full_name, role")
        .eq("id", user.id)
        .single();

    if (profileError || !profile || profile.role !== "admin") {
      await supabase.auth.signOut();
      location.replace("login.html");
      return null;
    }

    const name = document.getElementById("teacherName");

    if (name) {
      name.textContent = profile.full_name || user.email || "Учитель";
    }

    return user;

  } catch (error) {
    console.error("Помилка перевірки адміністратора:", error);
    location.replace("login.html");
    return null;
  }
}


// Вихід з адмінпанелі
export async function logout() {
  const button = document.getElementById("logoutButton");

  if (button) {
    button.disabled = true;
    button.textContent = "Вихід...";
  }

  try {
    const { error } = await supabase.auth.signOut();

    if (error) {
      throw error;
    }

    location.replace("login.html");

  } catch (error) {
    console.error("Помилка виходу:", error);

    if (button) {
      button.disabled = false;
      button.textContent = "Вийти";
    }

    alert("Не вдалося вийти з адмінпанелі. Спробуйте ще раз.");
  }
}
```