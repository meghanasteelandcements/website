/**
 * PRODUCT CATALOGUE SETTINGS
 * ------------------------------------------------------------------
 * One entry per catalogue category (they appear in this order, in the
 * page, the sticky category menu and the nav).
 *
 *   showImages : true  -> product cards show their photo
 *                false -> product cards are text-only for THIS
 *                         category (other categories are unaffected)
 *
 * Example: no photos for Steel, photos for Cement and Essentials:
 *   steel  -> showImages: false
 *   cement -> showImages: true
 *   others -> showImages: true
 *
 * Photos live in  public/images/catalogue/<id>/<file>  and the file name
 * comes from the "Image" column of the category's Excel sheet. A blank
 * Image cell (or a missing file) simply shows that card without a photo.
 */
export const CATALOGUE_CATEGORIES = [
    {
        id: "steel",
        title: "Steel",
        excel: "/data/steel.xlsx",
        showImages: true,
    },
    {
        id: "cement",
        title: "Cement",
        excel: "/data/cement.xlsx",
        showImages: true,
    },
    {
        id: "others",
        title: "Construction Essentials",
        excel: "/data/others.xlsx",
        showImages: true,
    },
];
