export function TableHeader() {
  return (
    <>
      <thead className="bg-[#EDE9FE] text-[#716A85]">
        <tr>
          <th className="p-4 w-12">
            <input type="checkbox" />
          </th>
          <th className="p-4">
            <span>Имя</span>
          </th>
          <th className="p-4">
            <span>Email</span>
          </th>
          <th className="p-4">
            <span>Статус</span>
          </th>
          <th className="p-4">
            <span>Последний вход</span>
          </th>
        </tr>
      </thead>
    </>
  );
}
