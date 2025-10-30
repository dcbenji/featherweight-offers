import { json, LoaderFunctionArgs } from "@remix-run/node";
import { useNavigate } from "@remix-run/react";
import {
  Page,
  Layout,
  Form,
  FormLayout,
  Card,
  TextField,
  Button,
  Select,
  Stack,
} from "@shopify/polaris";
import { authenticate } from "../shopify.server";
import { useState } from "react";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  await authenticate.admin(request);
  return json({});
};

export default function NewDiscount() {
  const navigate = useNavigate();
  const [discountType, setDiscountType] = useState('percentage');
  const [discountValue, setDiscountValue] = useState('');
  const [discountCode, setDiscountCode] = useState('');

  const handleSubmit = () => {
    // TODO: Implement discount creation
    console.log('Creating discount:', { discountType, discountValue, discountCode });
  };

  return (
    <Page
      title="Create New Discount"
      backAction={{ content: "Discounts", onAction: () => navigate("/app/discounts") }}
    >
      <Layout>
        <Layout.Section>
          <Form onSubmit={handleSubmit}>
            <Card>
              <Card.Section>
                <FormLayout>
                  <Select
                    label="Discount type"
                    options={[
                      { label: 'Percentage', value: 'percentage' },
                      { label: 'Fixed amount', value: 'fixed_amount' },
                    ]}
                    value={discountType}
                    onChange={setDiscountType}
                  />
                  <TextField
                    label="Discount value"
                    type="number"
                    value={discountValue}
                    onChange={setDiscountValue}
                    suffix={discountType === 'percentage' ? '%' : '$'}
                    autoComplete="off"
                  />
                  <TextField
                    label="Discount code"
                    value={discountCode}
                    onChange={setDiscountCode}
                    autoComplete="off"
                    helpText="Customers will enter this code at checkout"
                  />
                  <Stack distribution="trailing">
                    <Button onClick={() => navigate("/app/discounts")}>Cancel</Button>
                    <Button primary submit>
                      Create Discount
                    </Button>
                  </Stack>
                </FormLayout>
              </Card.Section>
            </Card>
          </Form>
        </Layout.Section>
      </Layout>
    </Page>
  );
}
