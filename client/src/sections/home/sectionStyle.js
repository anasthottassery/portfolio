// Shared section boundaries stay aligned with the home content column.
export const homeSectionStyle = {
  position: "relative",
  py: { xs: "3rem", md: "4rem" },
  "&::before": { content: '\'\'', position: "absolute", top: 0, height: "1px", bgcolor: "#ddd", width: "calc(100% - 40px)", maxWidth: "1130px", left: "50%", transform: "translateX(-50%)" },
};
