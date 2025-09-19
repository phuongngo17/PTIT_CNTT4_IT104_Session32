export interface LoginState {
    isLoggedIn: boolean;
    email: string;
}

const initialState: LoginState = {
    isLoggedIn: false,
    email: "",
};

export const reduxLogins = (state = initialState, action: any): LoginState => {
    switch (action.type) {
        case "LOGIN":
            return { isLoggedIn: true, email: action.payload.email };
        case "LOGOUT":
            return { isLoggedIn: false, email: "" };
        default:
            return state;
    }
};

export const loginAction = (email: string) => ({
    type: "LOGIN",
    payload: { email },
});

export const logoutAction = () => ({
    type: "LOGOUT",
});
