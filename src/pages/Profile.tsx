import React from 'react'
import { useSelector } from 'react-redux'

export default function Profile() {
    const result = useSelector((data: any) => {
        return data.profiles.profile;
    })
    return (
        <div>
            Bài 1
            <ul>
                {result.map((item: any) => {
                    return <div key={item.id}>
                        <p>id:{item.id}</p>
                        <p>Họ và tên:{item.userName}</p>
                        <p>Giới tính:{item.gender}</p>
                        <p>Ngày sinh{item.dataBirth}</p>
                        <p>Địa chỉ:{item.address}</p>
                    </div>
                })}
            </ul>
        </div>
    )
}
