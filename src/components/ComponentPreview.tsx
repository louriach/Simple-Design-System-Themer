import React, { useState } from 'react';

// Import working SDS components only
import { 
  Button, 
  ButtonGroup,
  Text,
  TextHeading,
  TextStrong,
  Input,
  Dialog,
  DialogTitle,
  DialogDescription,
  DialogBody,

  DialogModal,
  DialogClose,
  Notification,

  SwitchField,
  SwitchGroup,

  CheckboxField,
  CheckboxGroup,

  RadioGroup,
  RadioField,
  Select,
  Tag,
  Navigation,
  NavigationButton,
  Textarea,
  Avatar,
  Link,
  Tab,
  Tabs,
  TabList,
  TabPanel
} from '../../figma-sds/src/ui/primitives';

// Disabled due to build issues
// import { 
//   Card, 
//   PricingCard,
//   Hero
// } from '../../figma-sds/src/ui/compositions';

import { 
  Flex, 
  Section 
} from '../../figma-sds/src/ui/layout';

// Import working icons
import { 
  IconHome,
  IconSettings,
  IconBarChart,
  IconMessageCircle,

  IconZap,
  IconShield,

  IconUser,
  IconSearch,
  IconEdit,
  IconTrash,
  IconInfo,
  IconAlertCircle
} from '../../figma-sds/src/ui/icons';

// Import essential CSS files
import '../../figma-sds/src/ui/primitives/Button/button.css';
import '../../figma-sds/src/ui/primitives/Text/text.css';
import '../../figma-sds/src/ui/primitives/Input/input.css';
import '../../figma-sds/src/ui/primitives/Dialog/dialog.css';
import '../../figma-sds/src/ui/primitives/Notification/notification.css';
import '../../figma-sds/src/ui/primitives/Switch/switch.css';
import '../../figma-sds/src/ui/primitives/Checkbox/checkbox.css';
import '../../figma-sds/src/ui/primitives/Radio/radio.css';
import '../../figma-sds/src/ui/primitives/Select/select.css';
import '../../figma-sds/src/ui/primitives/Tag/tag.css';
import '../../figma-sds/src/ui/primitives/IconButton/iconButton.css';
import '../../figma-sds/src/ui/primitives/Navigation/navigation.css';
import '../../figma-sds/src/ui/primitives/Textarea/textarea.css';
import '../../figma-sds/src/ui/primitives/Avatar/avatar.css';
import '../../figma-sds/src/ui/primitives/Link/link.css';
import '../../figma-sds/src/ui/primitives/Tab/tab.css';
import '../../figma-sds/src/ui/compositions/Cards/cards.css';
import '../../figma-sds/src/ui/layout/Flex/flex.css';
import '../../figma-sds/src/ui/layout/Section/section.css';
import '../../figma-sds/src/icons.css';

interface ComponentPreviewProps {
  customCSS: string;
  selectedComponents?: string[];
}

export const ComponentPreview: React.FC<ComponentPreviewProps> = ({ 
  customCSS, 
  selectedComponents = ['overview', 'primitives', 'compositions']
}) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <div className="component-preview">
      <style dangerouslySetInnerHTML={{ __html: customCSS }} />
      
      <div className="preview-section">
        <TextHeading>Complete SDS Component Library</TextHeading>
        <Text>All Simple Design System components with your custom design tokens applied</Text>
        
        <Section padding="600">
          <Tabs selectedKey={activeTab} onSelectionChange={(key) => setActiveTab(String(key))}>
            <TabList>
              <Tab id="overview">Overview</Tab>
              <Tab id="primitives">Primitives</Tab>
              <Tab id="compositions">Compositions</Tab>
            </TabList>

            {/* Overview Tab */}
            <TabPanel id="overview">
        <div className="component-showcase">
          
                {/* Disabled due to build issues with SDS compositions
                <Section padding="1600" variant="neutral">
                  <Hero flexProps={{ direction: "column", gap: "800", alignSecondary: "center" }}>
                    <div style={{ textAlign: 'center', maxWidth: '600px' }}>
                      <TextHeading>Transform Your Design System</TextHeading>
                      <Text>
                        Create beautiful, consistent designs with our comprehensive design token theming system. 
                        Customize colors, typography, and spacing to match your brand perfectly.
                      </Text>
                    </div>
                    <Flex gap="400" alignPrimary="center">
                      <Button variant="primary" size="medium">Get Started</Button>
                      <Button variant="neutral" size="medium">Learn More</Button>
                    </Flex>
                  </Hero>
                </Section>
                */}

                {/* Disabled due to build issues with SDS compositions
                <Section padding="1200" variant="stroke">
                  <Flex direction="column" gap="800" alignSecondary="center">
                    <div style={{ textAlign: 'center' }}>
                      <TextHeading>Pricing Plans</TextHeading>
                      <Text>Choose the perfect plan for your design system needs</Text>
                    </div>
                    
                    <Flex gap="600" wrap alignPrimary="center" type="third">
                      <PricingCard
                        sku="starter-monthly"
                        interval="month"
                        heading="Starter"
                        price="9"
                        priceCurrency="$"
                        priceLabel="/ month"
                        action="Choose Starter"
                        actionVariant="neutral"
                        size="large"
                        variant="stroke"
                        onAction={() => console.log('Starter selected')}
                        list={['Basic themes', 'CSS export', 'Community support']}
                      />
                      
                      <PricingCard
                        sku="pro-monthly"
                        interval="month"
                        heading="Pro"
                        price="29"
                        priceCurrency="$"
                        priceLabel="/ month"
                        action="Choose Pro"
                        actionVariant="primary"
                        size="large"
                        variant="brand"
                        onAction={() => console.log('Pro selected')}
                        list={['Advanced themes', 'Figma sync', 'Team collaboration', 'Priority support']}
                      />
                      
                      <PricingCard
                        sku="enterprise-monthly"
                        interval="month"
                        heading="Enterprise"
                        price="99"
                        priceCurrency="$"
                        priceLabel="/ month"
                        action="Choose Enterprise"
                        actionVariant="neutral"
                        size="large"
                        variant="stroke"
                        onAction={() => console.log('Enterprise selected')}
                        list={['Everything in Pro', 'Custom integrations', 'Dedicated support']}
                      />
                    </Flex>
                  </Flex>
                </Section>
                */}
              </div>
            </TabPanel>

            {/* Primitives Tab */}
            <TabPanel id="primitives">
              <div className="component-showcase">
                
                {/* Buttons */}
                <Section padding="800">
                  <Flex direction="column" gap="600">
                    <TextHeading>Buttons</TextHeading>
                    
                    <Flex direction="column" gap="400">
                      <Text>Button Sizes</Text>
                      <Flex gap="400" wrap alignPrimary="start">
                        <Button variant="primary" size="medium">Primary Medium</Button>
                        <Button variant="primary" size="small">Primary Small</Button>
                      </Flex>
                      
                      <Flex gap="400" wrap alignPrimary="start">
                        <Button variant="neutral" size="medium">Neutral</Button>
                        <Button variant="subtle" size="medium">Subtle</Button>
                        <Button variant="primary" size="medium" className="button-variant-danger-primary">Danger Primary</Button>
                        <Button variant="subtle" size="medium" className="button-variant-danger-subtle">Danger Subtle</Button>
                      </Flex>
                    </Flex>

                    <Flex direction="column" gap="400">
                      <Text>Icon Buttons</Text>
                      <Flex gap="400" wrap alignPrimary="start">
                        <Button variant="primary" size="medium" aria-label="Settings" className="icon-button">
                          <IconSettings />
                        </Button>
                        <Button variant="neutral" size="medium" aria-label="Search" className="icon-button">
                          <IconSearch />
                        </Button>
                        <Button variant="subtle" size="medium" aria-label="Edit" className="icon-button">
                          <IconEdit />
                        </Button>
                        <Button variant="primary" size="medium" aria-label="Delete" className="icon-button button-variant-danger-primary">
                          <IconTrash />
                        </Button>
                      </Flex>
                    </Flex>
                  </Flex>
                </Section>

                {/* Form Controls */}
                <Section padding="800" variant="neutral">
                  <Flex direction="column" gap="800">
                    <TextHeading>Form Controls</TextHeading>
                    
                    <Flex gap="800" wrap>
                      <Flex direction="column" gap="600" style={{ flex: '1', minWidth: '300px' }}>
                        <Flex direction="column" gap="400">
                          <Text>Text Inputs</Text>
                          <Input placeholder="Enter your name" />
                          <Input placeholder="Enter your email" type="email" />
                          <Input placeholder="Password" type="password" />
                          <Textarea placeholder="Enter your message" />
                        </Flex>

                        <Flex direction="column" gap="400">
                          <Text>Selection Controls</Text>
                          <Select>
                            <option>Choose an option</option>
                      <option>Option 1</option>
                      <option>Option 2</option>
                            <option>Option 3</option>
                          </Select>
                        </Flex>
                      </Flex>

                      <Flex direction="column" gap="600" style={{ flex: '1', minWidth: '300px' }}>
                        <Flex direction="column" gap="400">
                          <Text>Checkboxes & Switches</Text>
                          <CheckboxGroup>
                            <CheckboxField value="terms">Accept terms and conditions</CheckboxField>
                            <CheckboxField value="newsletter" defaultSelected>Subscribe to newsletter</CheckboxField>
                            <CheckboxField value="partial" isIndeterminate>Partial selection</CheckboxField>
                          </CheckboxGroup>
                          <SwitchGroup>
                            <SwitchField>Enable notifications</SwitchField>
                            <SwitchField defaultSelected>Dark mode</SwitchField>
                          </SwitchGroup>
                        </Flex>
                      </Flex>

                      <Flex direction="column" gap="400">
                        <Text>Radio Groups</Text>
                        <RadioGroup name="plan">
                          <RadioField value="basic">Basic Plan</RadioField>
                          <RadioField value="pro">Pro Plan</RadioField>
                          <RadioField value="enterprise">Enterprise Plan</RadioField>
                        </RadioGroup>
                      </Flex>
                    </Flex>
                  </Flex>
                </Section>

                {/* Data Display */}
                <Section padding="800">
                  <Flex direction="column" gap="800">
                    <TextHeading>Data Display</TextHeading>
                    
                    <Flex direction="column" gap="600">
                      <Text>Avatars</Text>
                      <Flex gap="400" alignPrimary="start">
                        <Avatar size="small" />
                        <Avatar size="medium" />
                        <Avatar size="large" />
                      </Flex>
                    </Flex>

                    <Flex direction="column" gap="600">
                      <Text>Tags & Badges</Text>
                      <Flex gap="300" wrap>
                        <Tag scheme="neutral">Neutral</Tag>
                        <Tag scheme="brand">Brand</Tag>
                        <Tag scheme="positive">Success</Tag>
                        <Tag scheme="warning">Warning</Tag>
                        <Tag scheme="danger">Error</Tag>
                      </Flex>
                    </Flex>

                    <Flex direction="column" gap="600">
                      <Text>Links</Text>
                      <Flex gap="400" direction="column" alignSecondary="start">
                        <Link href="#">Primary Link</Link>
                        <Link href="#">Secondary Link</Link>
                        <Link href="https://example.com">External Link</Link>
                      </Flex>
                    </Flex>
                  </Flex>
                </Section>

                {/* Navigation */}
                <Section padding="800" variant="stroke">
                  <Flex direction="column" gap="800">
                    <TextHeading>Navigation</TextHeading>
                    
                    <Flex direction="column" gap="600">
                      <Text>Navigation Bar</Text>
                      <Navigation direction="row">
                        <NavigationButton isSelected icon={<IconHome size="20" />}>
                          Home
                        </NavigationButton>
                        <NavigationButton icon={<IconBarChart size="20" />}>
                          Analytics
                        </NavigationButton>
                        <NavigationButton icon={<IconSettings size="20" />}>
                          Settings
                        </NavigationButton>
                        <NavigationButton icon={<IconMessageCircle size="20" />}>
                          Messages
                        </NavigationButton>
                      </Navigation>
                    </Flex>

                    <Flex direction="column" gap="600">
                      <Text>Pagination Example</Text>
                      <Flex gap="200" alignPrimary="center">
                        <Button variant="neutral" size="small">Previous</Button>
                        <Button variant="primary" size="small">1</Button>
                        <Button variant="neutral" size="small">2</Button>
                        <Button variant="neutral" size="small">3</Button>
                        <Button variant="neutral" size="small">Next</Button>
                      </Flex>
                    </Flex>
                  </Flex>
                </Section>

                {/* Feedback */}
                <Section padding="800">
                  <Flex direction="column" gap="800">
                    <TextHeading>Feedback & Status</TextHeading>
                    
                    <Flex direction="column" gap="600">
                      <Text>Notifications</Text>
                      <Flex direction="column" gap="400" style={{ maxWidth: '500px' }}>
                        <Notification variant="message" icon={<IconInfo size="20" />} isDismissible>
                          <TextStrong>Information</TextStrong>
                          <Text>This is an informational message notification with dismiss option.</Text>
                          <Button size="small">Action</Button>
                        </Notification>
                        <Notification variant="alert" icon={<IconAlertCircle size="20" />} isDismissible>
                          <TextStrong>Important Alert</TextStrong>
                          <Text>This is an important alert notification that requires attention.</Text>
                        </Notification>
                      </Flex>
                    </Flex>

                    <Flex direction="column" gap="600">
                      <Text>Dialog Example</Text>
                      <Button variant="primary" onPress={() => setIsDialogOpen(true)}>Open Dialog</Button>
                      <DialogModal
                        isDismissable
                        isOpen={isDialogOpen}
                        onOpenChange={setIsDialogOpen}
                      >
                        <Dialog type="card">
                          <DialogClose onPress={() => setIsDialogOpen(false)} />
                          <DialogTitle>Confirm Action</DialogTitle>
                          <DialogDescription>
                            Are you sure you want to proceed with this action? This action cannot be undone.
                          </DialogDescription>
                          <DialogBody>
                            <Input placeholder="Enter confirmation text..." />
                          </DialogBody>
                          <ButtonGroup align="end">
                            <Button variant="primary" onPress={() => setIsDialogOpen(false)}>Confirm</Button>
                            <Button variant="subtle" onPress={() => setIsDialogOpen(false)}>Cancel</Button>
                          </ButtonGroup>
                        </Dialog>
                      </DialogModal>
                    </Flex>
                  </Flex>
                </Section>
              </div>
            </TabPanel>

            {/* Compositions Tab */}
            <TabPanel id="compositions">
              <div className="component-showcase">
                
                {/* Disabled due to build issues with SDS compositions
                <Section padding="800">
                  <Flex direction="column" gap="800">
                    <TextHeading>Card Compositions</TextHeading>
                    
                    <Flex gap="600" wrap type="third">
                      <Card variant="stroke" padding="600" direction="vertical">
                        <Flex direction="column" gap="400" alignSecondary="start">
                          <IconZap size="32" />
                          <TextHeading>Lightning Fast</TextHeading>
                          <Text>Optimized for performance with minimal bundle size and maximum efficiency.</Text>
                          <Button variant="primary" size="medium">Learn More</Button>
                        </Flex>
                      </Card>
                      
                      <Card variant="brand" padding="600" direction="vertical">
                        <Flex direction="column" gap="400" alignSecondary="start">
                          <IconShield size="32" />
                          <TextHeading>Secure by Design</TextHeading>
                          <Text>Built with security best practices and regular vulnerability assessments.</Text>
                          <Button variant="neutral" size="medium">Security Guide</Button>
                        </Flex>
                      </Card>
                      
                      <Card variant="stroke" padding="600" direction="vertical">
                        <Flex direction="column" gap="400" alignSecondary="start">
                          <IconUser size="32" />
                          <TextHeading>User Focused</TextHeading>
                          <Text>Designed with user experience and accessibility as top priorities.</Text>
                          <Button variant="primary" size="medium">View Examples</Button>
                        </Flex>
                      </Card>
                    </Flex>
                  </Flex>
                </Section>

                <Section padding="800" variant="neutral">
                  <Flex direction="column" gap="800">
                    <TextHeading>Interactive Examples</TextHeading>
                    
                    <Flex direction="column" gap="400" style={{ maxWidth: '500px' }}>
                      <Card variant="stroke" padding="600">
                        <Flex direction="column" gap="300">
                          <TextHeading>What is a design system?</TextHeading>
                          <Text>A design system is a collection of reusable components and guidelines that ensure consistency across digital products.</Text>
                        </Flex>
                      </Card>
                      <Card variant="stroke" padding="600">
                        <Flex direction="column" gap="300">
                          <TextHeading>How do design tokens work?</TextHeading>
                          <Text>Design tokens are the visual design atoms of the design system — specifically, they are named entities that store visual design attributes.</Text>
                        </Flex>
                      </Card>
                    </Flex>
                  </Flex>
                </Section>
                */}
        </div>
            </TabPanel>
          </Tabs>
        </Section>
      </div>
    </div>
  );
};