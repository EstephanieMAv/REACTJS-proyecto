export const validateProduct = (product) => {
  const errors = {};

  if (!product.name.trim()) {
    errors.name =
      "Por favor, señor/señora, ¿cómo se llama este producto? No puedo vender algo anónimo.";
  }
  if (!product.price || product.price <= 0) {
    errors.price =
      "El precio debe ser mayor a cero, por favor; yo también tengo que pagar el alquiler del Kwik-E-Mart.";
  }
  if (!product.description.trim()) {
    errors.description =
      "Falta la descripción, señor/señora; con todo respeto, una palabra no cuesta nada.";
  }
  if (!product.category.trim()) {
    errors.category =
      "Por favor, elija una categoría; ya tengo bastante con los octillizos como para andar adivinando.";
  }
  if (!product.file) {
    errors.file =
      "Sea tan amable de elegir una imagen; los ojos de la clientela también compran.";
  }
  return errors;
};
