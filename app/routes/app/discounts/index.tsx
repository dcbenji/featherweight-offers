import { json } from "@remix-run/node";
import { LoaderFunctionArgs } from "@remix-run/node";
import { Page, Layout, Card, EmptyState } from "@shopify/polaris";
import { authenticate } from "../../../shopify.server";
import { useNavigate } from "@remix-run/react";
import { boundary } from "@shopify/shopify-app-remix/server";
import { useRouteError } from "@remix-run/react";

export async function loader({ request }: LoaderFunctionArgs) {
  await authenticate.admin(request);
  return json({
    discounts: [], // We'll populate this later
  });
}

export default function DiscountsPage() {
  const navigate = useNavigate();

  return (
    <Page
      title="Discount Management"
      primaryAction={{
        content: 'Create discount',
        onAction: () => navigate("/app/discounts/new"),
      }}
    >
      <Layout>
        <Layout.Section>
          <Card>
            <EmptyState
              heading="Manage your store discounts"
              action={{
                content: 'Create discount',
                onAction: () => navigate("/app/discounts/new"),
              }}
              image="https://cdn.shopify.com/shopifycloud/web/assets/v1/67d1bd2c42a85e55c5120825643f2e43.svg"
            >
              <p>Create and manage various types of discounts for your quilting and sewing products.</p>
            </EmptyState>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}

export function ErrorBoundary() {
  return boundary.error(useRouteError());
} 