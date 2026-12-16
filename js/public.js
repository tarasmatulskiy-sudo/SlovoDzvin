
export async function loadPosts(containerId, pageSlug = null) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.textContent = "Завантаження публікацій...";

  try {
    let query = supabase
      .from("posts")
      .select("id,title,slug,page_slug,category,excerpt,published_at")
      .eq("status", "published");

    // Якщо вказана сторінка — показуємо матеріали тільки для неї
    if (pageSlug) {
      query = query.eq("page_slug", pageSlug);
    }

    const { data, error } = await query
      .order("published_at", { ascending: false });

    if (error) throw error;

    container.replaceChildren();

    if (!data || data.length === 0) {
      container.textContent =
        "Поки що немає опублікованих матеріалів.";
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
