export const defaultSchema = {
  ComponentName: "Box",
  props: {
    sx: {
      display: "flex",
      flexDirection: "column",
      gap: 2,
      width: 300,
      margin: "0 auto",
      marginTop: 5,
    },
  },
  children: [
    {
      ComponentName: "TextField",
      props: {
        label: "Email",
        value: "@bind:email|default:test",
        onChange: "@action:ON_EMAIL_CHANGE",
      },
    },
    {
      ComponentName: "Button",
      props: {
        variant: "contained",
        onClick: "@action:ON_SUBMIT",
      },
      children: "Submit",
    },
  ],
};