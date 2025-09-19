const initialTheme = {
    darkMode:false   
}
export const reduxTheme = (state = initialTheme, action: any) => {
    switch (action.type) {
        case "TOGGLETHEME":
            return { ...state, darkMode: !state.darkMode };
        case "SETTHEME":
            return { ...state, darkMode: action.payload };
        default:
            return state;
    }
}
export const toggleTheme = () => ({
    type: "TOGGLETHEME"
});
export const setTheme = (payload: boolean) => ({
    type: "SETTHEME",
    payload
});