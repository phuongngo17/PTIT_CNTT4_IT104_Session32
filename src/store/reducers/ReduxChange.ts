const initialChange = {
    company:"Rikkei Academy"
}
export const reduxChange = (state = initialChange, action: any) => {
    switch (action.type) {
        case "CHANGE":
            return {...state,company:"RikkeiSoft"}
        default:
            return state
    }
}