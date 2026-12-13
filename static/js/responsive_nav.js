function responsive_nav() {
    var getnav_id = document.getElementById("Topnav_links");
    if (getnav_id.className === "topnav_links") {
        getnav_id.className += " responsive";
        console.log(getnav_id)
    } else {
        getnav_id.className = "topnav_links";
    }
}