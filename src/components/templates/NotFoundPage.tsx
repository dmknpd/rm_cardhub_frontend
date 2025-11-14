import {
  NotFoundMessage,
  type NotFoundMessageProps,
} from "../atoms/NotFoundMessage";
import { Layout } from "./Layout";

export const NotFoundPage = ({ entity }: NotFoundMessageProps) => (
  <Layout center>
    <NotFoundMessage entity={entity} />
  </Layout>
);
