import type { FC } from "hono/jsx";

const Layout: FC = (props) => {
  return (
    <html>
      <body>{props.children}</body>
    </html>
  );
};

type AuthorT = {
  id: string;
  name: string;
  birthday?: Date;
  createdAt: Date;
};
const Top: FC<{ authors: AuthorT[] }> = (props: { authors: AuthorT[] }) => {
  return (
    <Layout>
      <h1>Hello Authors!</h1>
      <ul>
        {props.authors.map((author) => {
          return <li>{author.name}</li>;
        })}
      </ul>
    </Layout>
  );
};

export default Top;
