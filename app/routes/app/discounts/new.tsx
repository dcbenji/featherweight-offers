import { json } from "@remix-run/node";
import { LoaderFunctionArgs } from "@remix-run/node";
import { Page, Layout, BlockStack, Card, Box, Text, Button } from "@shopify/polaris";
import { authenticate } from "../../../shopify.server";
import { useNavigate } from "@remix-run/react";
import polarisStyles from "@shopify/polaris/build/esm/styles.css";
import { boundary } from "@shopify/shopify-app-remix/server";
import { useRouteError } from "@remix-run/react";

const DISCOUNT_TYPES = [
  {
    id: 'buy-x-get-y',
    title: 'Buy X Get Y Free',
    description: 'Offer a free item when customers buy a specific product',
    example: 'Buy any pattern, get a second pattern free',
  },
  {
    id: 'bundle',
    title: 'Bundle Discount',
    description: 'Offer a discount when items are bought together',
    example: 'Get 15% off when buying a complete kit',
  },
  {
    id: 'category',
    title: 'Category Discount',
    description: 'Apply a discount to an entire category of products',
    example: 'All batting 20% off',
  },
];

export const links = () => [{ rel: "stylesheet", href: polarisStyles }];

export async function loader({ request }: LoaderFunctionArgs) {
  await authenticate.admin(request);
  return json({});
}

export default function NewDiscount() {
  const navigate = useNavigate();

  return (
    <Page
      title="Create New Discount"
      backAction={{ content: "Discounts", onAction: () => navigate("/app/discounts") }}
    >
      <Layout>
        <Layout.Section>
          <BlockStack gap="400">
            {DISCOUNT_TYPES.map((type) => (
              <Card key={type.id}>
                <Box padding="400">
                  <BlockStack gap="400">
                    <Text variant="headingMd" as="h2">{type.title}</Text>
                    <Text variant="bodyMd" as="p">{type.description}</Text>
                    <Text variant="bodySm" as="p" tone="subdued">Example: {type.example}</Text>
                    <Button
                      variant="primary"
                      onClick={() => navigate(`/app/discounts/${type.id}/new`)}
                    >
                      Create {type.title}
                    </Button>
                  </BlockStack>
                </Box>
              </Card>
            ))}
          </BlockStack>
        </Layout.Section>
      </Layout>
    </Page>
  );
}

export function ErrorBoundary() {
  return boundary.error(useRouteError());
}