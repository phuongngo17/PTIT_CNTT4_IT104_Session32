// reducer bản chất là những cái hàm, mục đích của hàm để tính toán trả về state mới dựa vào action
const initalState = {
    count: 0,
    status: true
}
export const reducerCouter: any = (state = initalState, action: any) => {
    switch (action.type) {
        case "INCREMENT":
            state.count = state.count + 1;
            return { ...state }
        case "REDUCE":
            state.count = state.count - 1;
            return {...state}
        default:
            return state
    }
}