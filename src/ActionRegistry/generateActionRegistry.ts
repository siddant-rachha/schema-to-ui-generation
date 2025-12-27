/* eslint-disable @typescript-eslint/no-explicit-any */

const setStateHelper = (
  setState: React.Dispatch<React.SetStateAction<any>>,
  updates: Record<string, any>
) => {
  setState((prev: any) => ({
    ...prev,
    ...updates,
  }));
}

export const generateActionRegistry = (
  state: { [key: string]: any },
  setState: React.Dispatch<React.SetStateAction<any>>
) => {
  const actionRegistry: Record<string, (...args: any[]) => void> = {

    // default schema actions
    ON_SUBMIT: () => {
      alert(state.email);
      setStateHelper(setState, { isDrawerOpen: true });
    },
    ON_EMAIL_CHANGE: (e: React.ChangeEvent<HTMLInputElement>) => {
      setStateHelper(setState, { email: e.target.value });
    },

    // demo drawer schema actions
    DemoDrawer_OnEmailChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      setStateHelper(setState, { DemoDrawer_email: e.target.value });
    },
    DemoDrawer_OnPasswordChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      setStateHelper(setState, { DemoDrawer_password: e.target.value });
    },
    DemoDrawer_OnSubmit: () => {
      console.log(`Email: ${state.DemoDrawer_email}\nPassword: ${state.DemoDrawer_password}`);
      setStateHelper(setState, { DemoDrawer_isFirstDrawerOpen: true });
    },
    DemoDrawer_OnCloseFirstDrawer: () => {
      setStateHelper(setState, { DemoDrawer_isFirstDrawerOpen: false });
    },
    DemoDrawer_OnOpenSecondDrawer: () => {
      setStateHelper(setState, { DemoDrawer_isSecondDrawerOpen: true });
    },
    DemoDrawer_OnCloseSecondDrawer: () => {
      setStateHelper(setState, { DemoDrawer_isSecondDrawerOpen: false });
    },
  };
  return actionRegistry;
};
