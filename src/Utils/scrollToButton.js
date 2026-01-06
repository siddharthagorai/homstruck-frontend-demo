export const scrollToButton = (buttonRef) => {
    if (buttonRef && buttonRef.current) {
      buttonRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };
  