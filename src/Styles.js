const Styles = {
  boxwhite: "xl:max-w-[1280px] w-full",
  heading2:
    "font-poppins font-normall text-dimwhite text- [18px] loading- [30 8px]",
  flexCenter: "flex justify-center items-center",
  flexStart: "flex justify-center items-start",

  paddingX: "sm: px-16 px-6",
  paddingy: "sm:py-16 py-6",
  padding: "sm px-16 px-6 sm: py-12 py-4",

  marginx: "sm : mx-16 mx-6",
  marginy: "sm: my-16 my-6",
};

export const Layout = {
  section: `flex md : flex-row flex-col ${Styles.paddingy}`,
  sectionRevers: `flex md:flex-row flex-col-reverse ${Styles.flexCenter} md:ml-10 ml-0 md : mt-0 mt-10 relative`,
  sectionImg: `flex-1 flex ${Styles.flexCenter} md:ml-10 ml-0  md:mt-0 mt-10 relative`,
  sectionInfo: `flex-1 ${Styles.flexStart} flex-col`,
};
export default Styles;
