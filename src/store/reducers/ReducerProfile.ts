const initialProfile = {
    profile: [
        {
            id: 1,
            userName: "Nguyễn Văn Nam",
            gender: "Nam",
            dataBirth: "20/03/2023",
            address:"Thanh Xuân, Hà Nội"
        }
    ]
}
export const reducerProfile: any = (state = initialProfile, action: any) => {
    switch (action.type) {
        case "UPDATE":
        return {...state}
        default:
            return state;
    }
}