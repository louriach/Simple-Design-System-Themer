import { useMediaQuery } from "hooks";
import { IconActivity, IconUsers, IconTrendingUp, IconStar } from "icons";
import { placeholder } from "images";
import { Flex, FlexItem, Section } from "layout";
import {
  Card,
  PricingCard,
  ProductInfoCard,
  ReviewCard,
  StatsCard,
  TestimonialCard,
} from "compositions";
import {
  TextContentHeading,
  TextHeading,
  Text,
  Image,
  Button,
  ButtonGroup,
} from "primitives";

export function Cards() {
  const { isMobile } = useMediaQuery();
  const flexGap = isMobile ? "600" : "1200";
  const sectionPadding = isMobile ? "600" : "1600";

  return (
    <Section padding={sectionPadding} variant="neutral">
      <Flex container direction="column" alignSecondary="stretch" gap={flexGap}>
        <TextContentHeading
          align="center"
          heading="Card Components"
          subheading="Explore the different types of cards available in Simple Design System"
        />

        {/* Basic Cards */}
        <Flex container direction="column" gap="800">
          <TextHeading>Basic Cards</TextHeading>
          <Flex container type="half" gap="600">
            <FlexItem>
              <Card
                direction="vertical"
                variant="default"
                padding="600"
                asset={<IconActivity size="32" />}
              >
                <TextHeading>Default Card</TextHeading>
                <Text>
                  This is a basic card with an icon asset. Cards can contain
                  any combination of content including text, images, and buttons.
                </Text>
                <ButtonGroup>
                  <Button variant="primary">Learn More</Button>
                  <Button variant="subtle">View Details</Button>
                </ButtonGroup>
              </Card>
            </FlexItem>
            <FlexItem>
              <Card
                direction="vertical"
                variant="stroke"
                padding="600"
                asset={
                  <Image
                    src={placeholder}
                    alt="Card example"
                    aspectRatio="16-9"
                    size="small"
                  />
                }
              >
                <TextHeading>Stroke Card</TextHeading>
                <Text>
                  This card variant has a stroke border and includes an image
                  asset. The stroke variant provides better definition against
                  similar backgrounds.
                </Text>
                <ButtonGroup>
                  <Button variant="neutral">Get Started</Button>
                </ButtonGroup>
              </Card>
            </FlexItem>
          </Flex>
        </Flex>

        {/* Pricing Cards */}
        <Flex container direction="column" gap="800">
          <TextHeading>Pricing Cards</TextHeading>
          <Flex container type="third" gap="600">
            <FlexItem>
              <PricingCard
                sku="starter-monthly"
                interval="month"
                heading="Starter"
                price="9"
                priceCurrency="$"
                priceLabel="/ month"
                size="large"
                variant="stroke"
                action="Get Started"
                actionVariant="primary"
                onAction={() => console.log("Starter selected")}
                list={[
                  "Up to 5 projects",
                  "Basic support",
                  "1GB storage",
                  "Community access",
                ]}
              />
            </FlexItem>
            <FlexItem>
              <PricingCard
                sku="pro-monthly"
                interval="month"
                heading="Professional"
                price="29"
                priceCurrency="$"
                priceLabel="/ month"
                size="large"
                variant="brand"
                action="Choose Pro"
                actionVariant="neutral"
                onAction={() => console.log("Pro selected")}
                list={[
                  "Unlimited projects",
                  "Priority support",
                  "100GB storage",
                  "Advanced analytics",
                  "Team collaboration",
                ]}
              />
            </FlexItem>
            <FlexItem>
              <PricingCard
                sku="enterprise-monthly"
                interval="month"
                heading="Enterprise"
                price="99"
                priceCurrency="$"
                priceLabel="/ month"
                size="large"
                variant="stroke"
                action="Contact Sales"
                actionVariant="primary"
                onAction={() => console.log("Enterprise selected")}
                list={[
                  "Custom solutions",
                  "24/7 dedicated support",
                  "Unlimited storage",
                  "Advanced security",
                  "Custom integrations",
                  "SLA guarantee",
                ]}
              />
            </FlexItem>
          </Flex>
        </Flex>

        {/* Product Info Cards */}
        <Flex container direction="column" gap="800">
          <TextHeading>Product Cards</TextHeading>
          <Flex container type="quarter" gap="600">
            <FlexItem>
              <ProductInfoCard
                asset={
                  <Image
                    src={placeholder}
                    alt="Premium Headphones"
                    aspectRatio="4-3"
                    className="product-info-card-asset"
                  />
                }
                heading="Premium Headphones"
                price="299"
                description="High-quality wireless headphones with noise cancellation and superior sound quality."
                rating={4.8}
              />
            </FlexItem>
            <FlexItem>
              <ProductInfoCard
                asset={
                  <Image
                    src={placeholder}
                    alt="Smart Watch"
                    aspectRatio="4-3"
                    className="product-info-card-asset"
                  />
                }
                heading="Smart Watch"
                price="449"
                description="Advanced fitness tracking with heart rate monitoring and GPS capabilities."
                rating={4.6}
              />
            </FlexItem>
            <FlexItem>
              <ProductInfoCard
                asset={
                  <Image
                    src={placeholder}
                    alt="Wireless Speaker"
                    aspectRatio="4-3"
                    className="product-info-card-asset"
                  />
                }
                heading="Wireless Speaker"
                price="199"
                description="Portable Bluetooth speaker with 360-degree sound and waterproof design."
                rating={4.7}
              />
            </FlexItem>
            <FlexItem>
              <ProductInfoCard
                asset={
                  <Image
                    src={placeholder}
                    alt="Camera Lens"
                    aspectRatio="4-3"
                    className="product-info-card-asset"
                  />
                }
                heading="Camera Lens"
                price="899"
                description="Professional 85mm portrait lens with fast autofocus and image stabilization."
                rating={4.9}
              />
            </FlexItem>
          </Flex>
        </Flex>

        {/* Stats Cards */}
        <Flex container direction="column" gap="800">
          <TextHeading>Statistics Cards</TextHeading>
          <Flex container type="quarter" gap="600">
            <FlexItem>
              <StatsCard
                icon={<IconUsers size="32" />}
                stat="50,000+"
                description="Active Users"
              />
            </FlexItem>
            <FlexItem>
              <StatsCard
                icon={<IconTrendingUp size="32" />}
                stat="99.9%"
                description="Uptime"
              />
            </FlexItem>
            <FlexItem>
              <StatsCard
                icon={<IconStar size="32" />}
                stat="4.8/5"
                description="Customer Rating"
              />
            </FlexItem>
            <FlexItem>
              <StatsCard
                icon={<IconActivity size="32" />}
                stat="24/7"
                description="Support Available"
              />
            </FlexItem>
          </Flex>
        </Flex>

        {/* Review and Testimonial Cards */}
        <Flex container direction="column" gap="800">
          <TextHeading>Reviews & Testimonials</TextHeading>
          <Flex container type="half" gap="600">
            <FlexItem>
              <Flex direction="column" gap="600">
                <ReviewCard
                  stars={5}
                  title="Exceptional Quality"
                  body="The build quality and attention to detail is outstanding. Highly recommend this product to anyone looking for premium quality."
                  name="Sarah Johnson"
                  date="2 weeks ago"
                  src={placeholder}
                />
                <ReviewCard
                  stars={4}
                  title="Great Value"
                  body="Really happy with this purchase. Great features at a reasonable price point. The customer service was also excellent."
                  name="Mike Chen"
                  date="1 month ago"
                  src={placeholder}
                />
              </Flex>
            </FlexItem>
            <FlexItem>
              <Flex direction="column" gap="600">
                <TestimonialCard
                  heading="This design system has transformed how our team builds interfaces. The consistency and quality are unmatched."
                  name="Alex Rivera"
                  username="alexrivera"
                  src={placeholder}
                />
                <TestimonialCard
                  heading="Simple, elegant, and powerful. Everything we needed to scale our design process across multiple products."
                  name="Jordan Kim"
                  username="jordankim"
                  src={placeholder}
                />
              </Flex>
            </FlexItem>
          </Flex>
        </Flex>
      </Flex>
    </Section>
  );
} 