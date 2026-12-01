import React from 'react';
import { IconButton } from '@chakra-ui/react';

interface ContactIconProps {
  label: string;
  link: string;
  icon: React.ReactElement;
}

const ContactIcon: React.FC<ContactIconProps> = ({ label, link, icon }) => {
  return (
    <IconButton
      as="a"
      aria-label={label}
      isRound
      size="lg"
      color="card.fg"
      backgroundColor="card.bg"
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      icon={icon}
      variant="ghost"
      _hover={{ backgroundColor: 'card.buttonHover' }}
      _active={{ backgroundColor: 'card.buttonHover' }}
    />
  );
};

export default ContactIcon;
