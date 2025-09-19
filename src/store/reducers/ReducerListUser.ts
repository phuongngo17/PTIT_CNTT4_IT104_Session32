const initialUser = {
    user: [
        {
            id: 1,
            name: "Nguyễn Văn A",
            gender: "Nam",
            birth: "20/11/2023",
            address: "Thanh Xuân, Hà Nội",
        },
        {
            id: 2,
            name: "Nguyễn  Thị B",
            gender: "Nữ",
            birth: "20/11/2023",
            address: "Cầu Giấy, Hà Nội",
        }
    ]
}
export const reducerListUser: any = (state = initialUser, action: any) => {
    switch (action.type) {
        case "RENDER":
            return { ...state };
        default:
            return state;
    }
}