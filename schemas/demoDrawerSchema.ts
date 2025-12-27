const form = [
  {
    ComponentName: "TextField",
    props: {
      label: "Email",
      variant: "outlined",
      value: "@bind:DemoDrawer_email",
      onChange: "@action:DemoDrawer_OnEmailChange",
    },
  },
  {
    ComponentName: "TextField",
    props: {
      label: "Password",
      variant: "outlined",
      type: "password",
      value: "@bind:DemoDrawer_password",
      onChange: "@action:DemoDrawer_OnPasswordChange",
    },
  },
  {
    ComponentName: "Button",
    props: {
      variant: "contained",
      color: "primary",
      onClick: "@action:DemoDrawer_OnSubmit",
      sx: {
        mt: 2
      },
    },
    children: ["Submit"],
  },
];

const firstDrawerContent = [
  {
    ComponentName: "Drawer",
    props: {
      anchor: "right",
      open: "@bind:DemoDrawer_isFirstDrawerOpen|default:false",
      onClose: "@action:DemoDrawer_OnCloseFirstDrawer",
    },
    children: [
      {
        ComponentName: "Box",
        props: {
          sx: { width: 250, padding: 2 },
        },
        children: [
          {
            ComponentName: "Button",
            children: ["This opens the second drawer"],
            props: { onClick: "@action:DemoDrawer_OnOpenSecondDrawer" },
          },
        ],
      },
    ],
  },
];

const secondDrawerContent = [
  {
    ComponentName: "Drawer",
    props: {
      anchor: "right",
      open: "@bind:DemoDrawer_isSecondDrawerOpen|default:false",
      onClose: "@action:DemoDrawer_OnCloseSecondDrawer",
    },
    children: [
      {
        ComponentName: "Box",
        props: {
          sx: { width: 250, padding: 2 },
        },
        children: ["This is the second drawer"],
      },
    ],
  },
];

export const demoDrawerSchema = {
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
  children: [...form, ...firstDrawerContent, ...secondDrawerContent],
};
