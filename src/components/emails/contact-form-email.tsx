import React from 'react';
import {
  Html,
  Body,
  Head,
  Heading,
  Container,
  Preview,
  Section,
  Text,
} from '@react-email/components';

type ContactFormEmailProps = {
  message: string;
  senderEmail: string;
  senderName: string;
};

export const ContactFormEmail: React.FC<
  Readonly<ContactFormEmailProps>
> = ({ message, senderEmail, senderName }) => (
  <Html>
    <Head />
    <Preview>New message from your portfolio site</Preview>
    <Body style={main}>
      <Container style={container}>
        <Section style={box}>
          <Heading style={heading}>
            New message from {senderName}
          </Heading>
          <Text style={paragraph}>{message}</Text>
          <Text style={paragraph}>From,</Text>
          <Text style={paragraph}>{senderName}</Text>
          <Text style={paragraph}>
            Reply to: <a href={`mailto:${senderEmail}`}>{senderEmail}</a>
          </Text>
        </Section>
      </Container>
    </Body>
  </Html>
);

// Styles
const main = {
  backgroundColor: '#f6f9fc',
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
  backgroundColor: '#ffffff',
  margin: '0 auto',
  padding: '20px 0 48px',
  marginBottom: '64px',
};

const box = {
  padding: '0 48px',
};

const heading = {
  fontSize: '24px',
  lineHeight: '1.3',
  fontWeight: '700',
  color: '#484848',
};

const paragraph = {
  fontSize: '16px',
  lineHeight: '1.4',
  color: '#484848',
};
