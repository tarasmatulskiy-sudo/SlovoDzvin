
import { supabase } from "./supabase.js";

// ==========================================
// ЗАВАНТАЖЕННЯ ОПУБЛІКОВАНИХ СТАТЕЙ
// ==========================================

export async function loadPosts(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.textContent = "Завантаження публікацій...";

  try {
    const { data, error } = await supabase
      .from("posts")
      .select("id,title,slug,category,excerpt,published_at")
      .eq("status", "published")
      .order("published_at", { ascending: false });

    if (error) throw error;

    container.replaceChildren();

    if (!data || data.length === 0) {
      container.textContent =
        "Поки що немає опублікованих публікацій.";
      return;
    }

    const fragment = document.createDocumentFragment();

    data.forEach(post => {
      const card = document.createElement("article");
      card.className = "card";

      const title = document.createElement("h3");
      title.textContent = post.title || "Без назви";

      const category = document.createElement("p");
      category.textContent = post.category || "";

      const excerpt = document.createElement("p");
      excerpt.textContent = post.excerpt || "";

      const link = document.createElement("a");
      link.href = "article.html?id=" + encodeURIComponent(post.id);
      link.textContent = "Читати далі";

      card.append(title, category, excerpt, link);
      fragment.append(card);
    });

    container.append(fragment);

  } catch (error) {
    console.error("Помилка завантаження публікацій:", error);
    container.textContent =
      "Не вдалося завантажити публікації. Спробуйте пізніше.";
  }
}


// ==========================================
// ЗАВАНТАЖЕННЯ НАВЧАЛЬНИХ МАТЕРІАЛІВ
// ==========================================

export async function loadMaterials(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.textContent = "Завантаження документів...";

  try {
    const { data, error } = await supabase
      .from("materials")
      .select("id,title,description,file_url,file_type,created_at")
      .order("created_at", { ascending: false });

    if (error) throw error;

    container.replaceChildren();

    if (!data || data.length === 0) {
      container.textContent =
        "Поки що немає доступних документів.";
      return;
    }

    const fragment = document.createDocumentFragment();

    data.forEach(item => {
      const card = document.createElement("article");
      card.className = "card";

      const title = document.createElement("h3");
      title.textContent = item.title || "Без назви";

      const description = document.createElement("p");
      description.textContent = item.description || "";

      card.append(title, description);

      if (item.file_url) {
        const link = document.createElement("a");

        link.href = item.file_url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "Завантажити документ";

        card.append(link);
      } else {
        const message = document.createElement("p");
        message.textContent = "Файл поки недоступний.";
        card.append(message);
      }

      fragment.append(card);
    });

    container.append(fragment);

  } catch (error) {
    console.error("Помилка завантаження документів:", error);
    container.textContent =
      "Не вдалося завантажити документи. Спробуйте пізніше.";
  }
}
