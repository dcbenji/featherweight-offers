import { json, LoaderFunctionArgs } from "@remix-run/node";
import { useNavigate } from "@remix-run/react";
import { Page, Layout, Card, EmptyState, Button } from "@shopify/polaris";
import { authenticate } from "../shopify.server";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  await authenticate.admin(request);
  return json({
    discounts: [], // We'll populate this later
  });
};

export default function DiscountsPage() {
  const navigate = useNavigate();

  return (
    <Page
      title="Discount Management"
      primaryAction={{
        content: "Create discount",
        onAction: () => navigate("/app/discounts/new"),
      }}
    >
      <Layout>
        <Layout.Section>
          <Card>
            <EmptyState
              heading="Manage your store discounts"
              action={{
                content: "Create discount",
                onAction: () => navigate("/app/discounts/new"),
              }}
              image="https://cdn.shopify.com/s/files/1/0262/4071/2726/files/emptystate-files.png"
            >
              <p>Create and manage discounts for your products.</p>
            </EmptyState>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}
