interface RegisterState {
    email: string;
    password: string;
}

const initialRegister: RegisterState = {
    email: "",
    password: "",
};

export const reduxRegister = (state = initialRegister, action: any): RegisterState => {
    switch (action.type) {
        case "REGISTER":
            return { ...state, ...action.payload }; 
        default:
            return state;
    }
};

export const registerAction = (email: string, password: string) => ({
    type: "REGISTER",
    payload: { email, password },
});
