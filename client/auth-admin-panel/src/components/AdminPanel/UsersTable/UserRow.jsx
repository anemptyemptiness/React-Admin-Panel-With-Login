export function UserRow({
    isAllChecked,
    name,
    email,
    status,
    lastLoginAt,
}) {
  return (
    <>
        <tr>
            <td>
                <input type="checkbox" checked={isAllChecked ? true : false}/>
            </td>
            <td>
                {name}
            </td>
            <td>
                {email}
            </td>
            <td>
                {status}
            </td>
            <td>
                {lastLoginAt}
            </td>
        </tr>
    </>
  );
}
