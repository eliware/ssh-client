function expandHomePath(value, homedirFn) {
  return value?.replace(/^~(?=\\|\/|$)/, homedirFn());
}

export default expandHomePath;
