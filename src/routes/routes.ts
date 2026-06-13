import { JSX, lazy, LazyExoticComponent } from "react";
import { ShoppingPage } from "../02-component-patterns/pages/ShoppingPage";
import {
  FormikBasicPage,
  FormikAbstraction,
  FormikComponents,
  FormikYupPage,
  RegisterPage,
  RegisterFormikPage,
  DynamicForm,
} from "../03-forms/pages";

type JSXComponent = () => JSX.Element;

interface Route {
  to: string;
  path: string;
  name: string;
  Component: LazyExoticComponent<JSXComponent> | JSXComponent;
}

const Lazy1 = lazy(
  () =>
    import(
      /* webpackChunkName: "LazyPage1" */ "../01-lazyload/pages/LazyPage1"
    ),
);
const Lazy2 = lazy(
  () =>
    import(
      /* webpackChunkName: "LazyPage2" */ "../01-lazyload/pages/LazyPage2"
    ),
);
const Lazy3 = lazy(
  () =>
    import(
      /* webpackChunkName: "LazyPage3" */ "../01-lazyload/pages/LazyPage3"
    ),
);

export const routes: Route[] = [
  {
    to: "/register",
    path: "register",
    Component: RegisterPage,
    name: "Register Page",
  },
  {
    to: "/formik-basic",
    path: "formik-basic",
    Component: FormikBasicPage,
    name: "Formik Basic",
  },
  {
    to: "/formik-yup",
    path: "formik-yup",
    Component: FormikYupPage,
    name: "Formik Yup",
  },
  {
    to: "/formik-components",
    path: "formik-components",
    Component: FormikComponents,
    name: "Formik Components",
  },
  {
    to: "/formik-abstraction",
    path: "formik-abstraction",
    Component: FormikAbstraction,
    name: "Formik Abstraction",
  },
  {
    to: "/register-formik",
    path: "register-formik",
    Component: RegisterFormikPage,
    name: "Register Formik",
  },
  {
    to: "/dynamic-form",
    path: "dynamic-form",
    Component: DynamicForm,
    name: "Dynamic Form",
  },
  {
    to: "/lazy1",
    path: "lazy1",
    Component: Lazy1,
    name: "Lazy-1",
  },
  {
    to: "/lazy2",
    path: "lazy2",
    Component: Lazy2,
    name: "Lazy-2",
  },
  {
    to: "/lazy3",
    path: "lazy3",
    Component: Lazy3,
    name: "Lazy-3",
  },
  {
    to: "/",
    path: "/",
    Component: ShoppingPage,
    name: "Shopping",
  },
];
