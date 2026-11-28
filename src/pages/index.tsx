import { Home, Layout } from "@/components";

const Index = () => {
  return (
    <Layout>{({ openLogin }) => <Home openLogin={openLogin} />}</Layout>
  );
};
export default Index;
