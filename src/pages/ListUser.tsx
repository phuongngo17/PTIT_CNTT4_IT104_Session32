import React from 'react'
import { useSelector } from 'react-redux'

export default function ListUser() {
    const result = useSelector((data: any) =>data.listUser.user);
    return (
        <div>
            Bài 2
            <table border={1} style={{ borderCollapse: "collapse", width: "80%", textAlign: "center" }}>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Tên</th>
                        <th>Giới tính</th>
                        <th>Ngày sinh</th>
                        <th>Địa chỉ</th>
                        <th>Chức năng</th>
                    </tr>
                </thead>
                <tbody>
                    {result.map((item: any) => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.gender}</td>
                            <td>{item.birth}</td>
                            <td>{item.address}</td>
                            <td>
                                <button>Sửa</button>
                                <button>Xóa</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
