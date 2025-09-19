
const inititalState = {
    users: [
        {
            id: 1,
            name: "Minh thư",
            
        },
        {
            id: 2,
            name: "Minh Huyền",
        },
        {
            id: 3,
            name: "Lan Hồng",

        }
    ]
}
export const reducerStudents = (state= inititalState,action:any) => {
    switch (action.type) {
        case "ADD":
            return state;
        case "EDIT":
            return state
        case "DELETE":
            return state;
        default:
            return state
    }
}