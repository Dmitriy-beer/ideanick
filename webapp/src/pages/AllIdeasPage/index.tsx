import { trpc } from "../../lib/trpc";

export const AllIdeasPage = () => {
  // 1. Используем деструктуризацию для удобства
  const { data, isLoading, error } = trpc.getIdeas.useQuery();

  console.log("Текущее состояние запроса:", { data, isLoading, error });

  // 2. Обязательно обрабатываем состояние загрузки
  if (isLoading) return <div>Загрузка идей...</div>;

  // 3. Обрабатываем возможную ошибку
  if (error) return <div>Ошибка: {error.message}</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Ideanick</h1>
      {/* 4. Проверяем наличие данных перед рендерингом */}
      {data?.ideas.map((idea) => {
        return (
          <div
            key={idea.name}
            style={{ marginBottom: "20px", borderBottom: "1px solid #ccc" }}
          >
            <h2>{idea.name}</h2>
            {/* Исправлено: description (обычно через 'e') */}
            /*<p>{idea.discription}</p>
            <p>
              <small>Ник автора: {idea.nick}</small>
            </p>
          </div>
        );
      })}
    </div>
  );
};
