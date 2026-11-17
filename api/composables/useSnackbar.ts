export const useSnackbar = () => {
  const snackbar = useState<any>("snackbar", () => {
    return {
      type: "success",
      show: false,
      description: "",
    };
  });

  /**
   * Set snackbar
   *
   * @param {any} newSnackbar
   * @return {void}
   */
  const setSnackbar = (newSnackbar: any): void => {
    snackbar.value = newSnackbar;
  };

  return {
    setSnackbar,

    snackbar,
  };
};
