// Recipes for 4 servings. Ingredient: [name, qty, unit, aisle]
// Aisles: meat, produce, dairy, deli, pantry, wine, staple
const W = "https://upload.wikimedia.org/wikipedia/commons/";
const T = "https://thumb.wikimedia.org/wikipedia/commons/thumb/";
window.RECIPES = [
  {
    id: "saltimbocca", name: "Saltimbocca alla Romana", region: "Lazio", type: "protein", time: 25,
    tag: "Veal cutlets topped with prosciutto and sage. The name means 'jumps in the mouth'.",
    img: T + "2/29/Saltimbocca_01.jpg/960px-Saltimbocca_01.jpg", file: "Saltimbocca_01.jpg",
    side: "Garlicky green beans",
    ing: [["veal scallopini", 600, "g", "meat"], ["prosciutto", 8, "slices", "deli"], ["fresh sage", 1, "bunch", "produce"],
      ["butter", 3, "tbsp", "dairy"], ["dry white wine", 0.5, "cup", "wine"], ["green beans", 500, "g", "produce"],
      ["garlic", 2, "cloves", "produce"], ["lemon", 1, "", "produce"], ["flour", 0.25, "cup", "staple"]],
    steps: ["Pound the veal thin. Lay a sage leaf and a slice of prosciutto on each, pin with a toothpick.",
      "Dust the bare side with flour.", "Sear prosciutto side down in butter for 2 min, flip for 1 min. Keep warm.",
      "Deglaze the pan with wine, reduce by half, swirl in a knob of butter and spoon over.",
      "Sauté green beans with garlic and a squeeze of lemon."]
  },
  {
    id: "cacciatora", name: "Pollo alla Cacciatora", region: "Central Italy", type: "protein", time: 50,
    tag: "Hunter-style chicken braised with peppers, mushrooms, tomatoes, olives and rosemary.",
    img: T + "a/ad/Flickr_preppybyday_4618397089--Chicken_cacciatore.jpg/960px-Flickr_preppybyday_4618397089--Chicken_cacciatore.jpg",
    file: "Flickr_preppybyday_4618397089--Chicken_cacciatore.jpg", side: "Crusty bread optional",
    ing: [["bone-in chicken thighs", 8, "", "meat"], ["yellow onion", 1, "", "produce"], ["red bell pepper", 2, "", "produce"],
      ["cremini mushrooms", 250, "g", "produce"], ["garlic", 4, "cloves", "produce"], ["canned whole tomatoes", 1, "can (796 ml)", "pantry"],
      ["black olives", 0.5, "cup", "pantry"], ["fresh rosemary", 2, "sprigs", "produce"], ["dry white wine", 0.5, "cup", "wine"],
      ["olive oil", 2, "tbsp", "staple"]],
    steps: ["Season and brown the chicken skin side down in olive oil, about 6 min. Set aside.",
      "Soften onion, peppers and mushrooms 6 min, add garlic and rosemary.", "Add wine and reduce, then tomatoes (crushed by hand) and olives.",
      "Nestle chicken back in, cover and simmer 30 min until tender."]
  },
  {
    id: "piccata", name: "Pollo alla Piccata", region: "Lombardy", type: "protein", time: 25,
    tag: "Thin chicken cutlets in a bright lemon, butter and caper sauce.",
    img: T + "a/a6/Chicken_piccata_dinner_cooking_food.jpg/960px-Chicken_piccata_dinner_cooking_food.jpg",
    file: "Chicken_piccata_dinner_cooking_food.jpg", side: "Garlic broccolini",
    ing: [["boneless chicken breasts", 4, "", "meat"], ["lemon", 2, "", "produce"], ["capers", 3, "tbsp", "pantry"],
      ["butter", 3, "tbsp", "dairy"], ["chicken broth", 0.5, "cup", "pantry"], ["fresh parsley", 1, "bunch", "produce"],
      ["broccolini", 2, "bunches", "produce"], ["garlic", 2, "cloves", "produce"], ["flour", 0.25, "cup", "staple"]],
    steps: ["Butterfly and pound the chicken thin, season and dust with flour.", "Sear in butter and oil 3 min per side. Set aside.",
      "Add broth, lemon juice and capers, scrape the pan, reduce 2 min. Swirl in butter and parsley.",
      "Return the chicken to coat. Sauté broccolini with garlic on the side."]
  },
  {
    id: "ossobuco", name: "Ossobuco alla Milanese", region: "Lombardy", type: "protein", time: 120,
    tag: "Slow-braised veal shanks with gremolata. Pressure cooker cuts it to 45 min.",
    img: W + "e/e1/Ossobuco.jpg", file: "Ossobuco.jpg", side: "Cauliflower purée",
    ing: [["veal shanks", 4, "", "meat"], ["yellow onion", 1, "", "produce"], ["carrot", 2, "", "produce"], ["celery", 2, "stalks", "produce"],
      ["canned whole tomatoes", 1, "can (796 ml)", "pantry"], ["beef broth", 2, "cups", "pantry"], ["dry white wine", 1, "cup", "wine"],
      ["lemon", 1, "", "produce"], ["fresh parsley", 1, "bunch", "produce"], ["garlic", 2, "cloves", "produce"],
      ["cauliflower", 1, "head", "produce"], ["butter", 2, "tbsp", "dairy"], ["flour", 0.25, "cup", "staple"]],
    steps: ["Tie the shanks, dust with flour and brown well on both sides.", "Soften diced onion, carrot and celery. Add wine and reduce.",
      "Add tomatoes and broth, return the shanks, cover and braise 1.5 h (or 45 min under pressure).",
      "Gremolata: chop lemon zest, garlic and parsley together and scatter on top.", "Boil cauliflower and blend with butter."]
  },
  {
    id: "tagliata", name: "Tagliata di Manzo", region: "Tuscany", type: "protein", time: 25,
    tag: "Seared steak sliced over arugula with shaved parmigiano and cherry tomatoes.",
    img: W + "1/12/Bistecca_alla_fiorentina-01.jpg", file: "Bistecca_alla_fiorentina-01.jpg", side: "Arugula, tomato and parmigiano",
    ing: [["striploin steaks", 2, "", "meat"], ["arugula", 1, "clamshell", "produce"], ["parmigiano reggiano", 80, "g", "dairy"],
      ["cherry tomatoes", 1, "pint", "produce"], ["fresh rosemary", 2, "sprigs", "produce"], ["lemon", 1, "", "produce"],
      ["balsamic vinegar", 1, "tbsp", "staple"], ["olive oil", 2, "tbsp", "staple"]],
    steps: ["Bring steaks to room temp, salt generously.", "Sear in a ripping hot pan with rosemary, 3–4 min per side for medium rare.",
      "Rest 5 min, then slice against the grain.", "Fan over arugula and tomatoes, shave parmigiano, drizzle oil, lemon and balsamic."]
  },
  {
    id: "cotoletta", name: "Cotoletta alla Milanese", region: "Lombardy", type: "protein", time: 30,
    tag: "Golden breaded cutlet fried in butter, served with lemon and a sharp salad.",
    img: W + "a/a7/Cotoletta_e_patate_al_forno.jpg", file: "Cotoletta_e_patate_al_forno.jpg", side: "Arugula and cherry tomato salad",
    ing: [["veal or pork cutlets", 700, "g", "meat"], ["eggs", 2, "", "dairy"], ["breadcrumbs", 1.5, "cups", "pantry"],
      ["parmigiano reggiano", 50, "g", "dairy"], ["butter", 4, "tbsp", "dairy"], ["lemon", 1, "", "produce"],
      ["arugula", 1, "clamshell", "produce"], ["cherry tomatoes", 1, "pint", "produce"]],
    steps: ["Pound the cutlets thin.", "Dip in beaten egg, then in breadcrumbs mixed with grated parmigiano. Press well.",
      "Fry in foaming butter 3 min per side until deep golden.", "Salt immediately and serve with lemon wedges and the salad."]
  },
  {
    id: "acquapazza", name: "Pesce all'Acqua Pazza", region: "Campania", type: "protein", time: 25,
    tag: "White fish poached in 'crazy water' with cherry tomatoes, garlic and chili.",
    img: W + "b/bd/Acqua_pazza.jpg", file: "Acqua_pazza.jpg", side: "Sautéed zucchini",
    ing: [["white fish fillets (sea bass or cod)", 700, "g", "meat"], ["cherry tomatoes", 1, "pint", "produce"],
      ["garlic", 3, "cloves", "produce"], ["fresh parsley", 1, "bunch", "produce"], ["dry white wine", 0.5, "cup", "wine"],
      ["zucchini", 2, "", "produce"], ["chili flakes", 0.5, "tsp", "staple"], ["olive oil", 3, "tbsp", "staple"]],
    steps: ["Warm oil with sliced garlic and chili.", "Add halved tomatoes, cook 3 min until they burst.",
      "Add wine and 1 cup water, bring to a simmer.", "Slide in the fish, cover and poach 6–8 min. Finish with parsley and good oil."]
  },
  {
    id: "parmigiana", name: "Pollo alla Parmigiana", region: "Southern Italy, by way of NYC", type: "protein", time: 40,
    tag: "Crispy chicken cutlets under tomato sauce and melted mozzarella.",
    img: T + "1/17/Chicken_parm_at_a_diner.jpg/960px-Chicken_parm_at_a_diner.jpg", file: "Chicken_parm_at_a_diner.jpg", side: "Green salad",
    ing: [["boneless chicken breasts", 2, "large", "meat"], ["eggs", 2, "", "dairy"], ["breadcrumbs", 1, "cup", "pantry"],
      ["tomato passata", 1, "jar (680 ml)", "pantry"], ["fresh mozzarella", 250, "g", "dairy"], ["parmigiano reggiano", 50, "g", "dairy"],
      ["fresh basil", 1, "bunch", "produce"], ["mixed greens", 1, "bag", "produce"], ["olive oil", 4, "tbsp", "staple"]],
    steps: ["Halve the breasts into thin cutlets. Egg, then breadcrumbs.", "Pan-fry 3 min per side until golden.",
      "Lay in a baking dish, spoon over passata, top with mozzarella and parmigiano.", "Broil 5 min until bubbling. Finish with basil."]
  },
  {
    id: "porchetta", name: "Porchetta-Style Pork Tenderloin", region: "Lazio & Umbria", type: "protein", time: 40,
    tag: "Weeknight porchetta: tenderloin rubbed with fennel, garlic, rosemary and sage.",
    img: T + "0/03/Porchetta_%283168207946%29.jpg/960px-Porchetta_%283168207946%29.jpg", file: "Porchetta_(3168207946).jpg", side: "Roasted fennel",
    ing: [["pork tenderloin", 2, "", "meat"], ["fennel seeds", 1, "tbsp", "pantry"], ["garlic", 4, "cloves", "produce"],
      ["fresh rosemary", 2, "sprigs", "produce"], ["fresh sage", 1, "bunch", "produce"], ["lemon", 1, "", "produce"],
      ["fennel bulb", 2, "", "produce"], ["olive oil", 3, "tbsp", "staple"]],
    steps: ["Crush fennel seeds, garlic, rosemary, sage, lemon zest, salt and oil into a paste.",
      "Rub over the tenderloins and roast at 220°C / 425°F with wedged fennel for 22–25 min (to 63°C / 145°F).",
      "Rest 5 min and slice thick."]
  },
  {
    id: "salsiccia", name: "Salsiccia e Peperoni", region: "Southern Italy", type: "protein", time: 35,
    tag: "Italian sausages blistered with sweet peppers and onions. One pan.",
    img: T + "5/54/Sausage_and_peppers.jpg/960px-Sausage_and_peppers.jpg", file: "Sausage_and_peppers.jpg", side: "It's all in the pan",
    ing: [["Italian sausages", 8, "", "meat"], ["bell peppers (mixed colours)", 3, "", "produce"], ["yellow onion", 2, "", "produce"],
      ["garlic", 3, "cloves", "produce"], ["dried oregano", 1, "tsp", "staple"], ["balsamic vinegar", 1, "tbsp", "staple"],
      ["olive oil", 2, "tbsp", "staple"]],
    steps: ["Brown the sausages all over, 8 min. Set aside.", "Cook sliced peppers and onions in the fat until soft and charred, 12 min.",
      "Add garlic and oregano, return the sausages, cover 10 min.", "Splash with balsamic before serving."]
  },
  {
    id: "arrosticini", name: "Arrosticini", region: "Abruzzo", type: "protein", time: 30,
    tag: "Little lamb skewers from the mountains of Abruzzo. Grill or broil.",
    img: W + "d/d8/Campo_Imperatore_2009_-Ristoro_Mucciante_Arrosticini-_by_RaBoe_014.jpg",
    file: "Campo_Imperatore_2009_-Ristoro_Mucciante_Arrosticini-_by_RaBoe_014.jpg", side: "Grilled zucchini and eggplant",
    ing: [["boneless lamb leg", 900, "g", "meat"], ["wooden skewers", 1, "pack", "pantry"], ["fresh rosemary", 2, "sprigs", "produce"],
      ["lemon", 1, "", "produce"], ["garlic", 2, "cloves", "produce"], ["zucchini", 2, "", "produce"], ["eggplant", 1, "", "produce"],
      ["olive oil", 3, "tbsp", "staple"]],
    steps: ["Cut lamb into 2 cm cubes and toss with oil, garlic, rosemary and lemon. Marinate 30 min or all day.",
      "Thread tightly onto soaked skewers.", "Grill or broil on high, 2 min per side. Salt at the end.",
      "Grill sliced zucchini and eggplant alongside."]
  },
  {
    id: "scottadito", name: "Abbacchio a Scottadito", region: "Lazio", type: "protein", time: 20,
    tag: "Roman lamb chops eaten so hot they 'burn your fingers'.",
    img: T + "3/33/Abbacchio_Pasquale.jpg/960px-Abbacchio_Pasquale.jpg", file: "Abbacchio_Pasquale.jpg", side: "Sautéed rapini",
    ing: [["lamb chops", 12, "", "meat"], ["fresh rosemary", 2, "sprigs", "produce"], ["garlic", 3, "cloves", "produce"],
      ["lemon", 1, "", "produce"], ["rapini", 1, "bunch", "produce"], ["chili flakes", 0.5, "tsp", "staple"], ["olive oil", 3, "tbsp", "staple"]],
    steps: ["Rub chops with oil, rosemary and garlic.", "Sear on a very hot grill pan 2–3 min per side.",
      "Salt, squeeze lemon and serve straight away.", "Blanch rapini 2 min, then sauté with garlic and chili."]
  },
  {
    id: "scaloppine", name: "Scaloppine di Maiale al Limone", region: "Northern Italy", type: "protein", time: 20,
    tag: "Thin pork medallions in a silky lemon and white wine pan sauce.",
    img: T + "6/69/Scaloppine_al_limone.jpg/960px-Scaloppine_al_limone.jpg", file: "Scaloppine_al_limone.jpg", side: "Garlic spinach",
    ing: [["pork tenderloin", 1, "", "meat"], ["lemon", 2, "", "produce"], ["butter", 3, "tbsp", "dairy"], ["dry white wine", 0.5, "cup", "wine"],
      ["fresh parsley", 1, "bunch", "produce"], ["baby spinach", 1, "bag", "produce"], ["garlic", 2, "cloves", "produce"], ["flour", 0.25, "cup", "staple"]],
    steps: ["Slice tenderloin into medallions and pound thin. Dust with flour.", "Sear in butter 2 min per side.",
      "Deglaze with wine and lemon juice, reduce, swirl in butter and parsley.", "Wilt spinach with garlic."]
  },
  {
    id: "braciola", name: "Braciola di Maiale ai Ferri", region: "Southern Italy", type: "protein", time: 30,
    tag: "Grilled bone-in pork chops with charred eggplant, mint and vinegar.",
    img: W + "4/40/Braciola_di_maiale_e_melanzane_ai_ferri.jpg", file: "Braciola_di_maiale_e_melanzane_ai_ferri.jpg", side: "Grilled eggplant with mint",
    ing: [["bone-in pork chops", 4, "", "meat"], ["eggplant", 2, "", "produce"], ["garlic", 2, "cloves", "produce"], ["fresh mint", 1, "bunch", "produce"],
      ["dried oregano", 1, "tsp", "staple"], ["red wine vinegar", 2, "tbsp", "staple"], ["olive oil", 4, "tbsp", "staple"]],
    steps: ["Season chops with oil, oregano, salt and pepper.", "Grill 4–5 min per side to 63°C / 145°F.",
      "Grill sliced eggplant until soft and charred.", "Dress eggplant with garlic, mint, vinegar and oil."]
  },
  {
    id: "frittata", name: "Frittata di Zucchine e Ricotta", region: "All of Italy", type: "protein", time: 25,
    tag: "Fluffy oven frittata with zucchini, ricotta and parmigiano.",
    img: T + "7/77/Frittata02.jpg/960px-Frittata02.jpg", file: "Frittata02.jpg", side: "Green salad",
    ing: [["eggs", 10, "", "dairy"], ["zucchini", 2, "", "produce"], ["ricotta", 250, "g", "dairy"], ["parmigiano reggiano", 40, "g", "dairy"],
      ["yellow onion", 1, "", "produce"], ["fresh basil", 1, "bunch", "produce"], ["mixed greens", 1, "bag", "produce"], ["olive oil", 2, "tbsp", "staple"]],
    steps: ["Soften sliced onion and zucchini in an oven-safe pan, 8 min.", "Whisk eggs with parmigiano, salt and basil and pour over.",
      "Dot with spoonfuls of ricotta and cook on low 5 min.", "Finish under the broiler 3–4 min until puffed and set."]
  },
  {
    id: "vitello", name: "Vitello Tonnato", region: "Piedmont", type: "protein", time: 60,
    tag: "Chilled sliced veal under a creamy tuna-caper sauce. Make ahead, serve cold.",
    img: T + "6/62/Vitello_tonnato_2015.jpg/960px-Vitello_tonnato_2015.jpg", file: "Vitello_tonnato_2015.jpg", side: "Arugula salad",
    ing: [["veal eye of round roast", 900, "g", "meat"], ["canned tuna in olive oil", 2, "cans", "pantry"], ["mayonnaise", 0.5, "cup", "pantry"],
      ["anchovy fillets", 4, "", "pantry"], ["capers", 2, "tbsp", "pantry"], ["lemon", 1, "", "produce"], ["celery", 2, "stalks", "produce"],
      ["carrot", 1, "", "produce"], ["yellow onion", 1, "", "produce"], ["arugula", 1, "clamshell", "produce"]],
    steps: ["Poach the veal with celery, carrot and onion at a gentle simmer for 45 min. Cool in the liquid.",
      "Blend tuna, mayo, anchovies, capers, lemon juice and a splash of the poaching liquid until smooth.",
      "Slice the veal thin, spread with sauce and chill. Scatter capers on top."]
  },
  {
    id: "cioppino", name: "Cioppino", region: "Liguria, by way of San Francisco", type: "protein", time: 45,
    tag: "Genoese fishermen's seafood stew: shrimp, mussels and fish in tomato and wine.",
    img: W + "7/73/Cioppino.jpg", file: "Cioppino.jpg", side: "Lemon wedges",
    ing: [["shrimp", 450, "g", "meat"], ["mussels", 900, "g", "meat"], ["white fish fillets (sea bass or cod)", 450, "g", "meat"],
      ["fennel bulb", 1, "", "produce"], ["yellow onion", 1, "", "produce"], ["garlic", 4, "cloves", "produce"],
      ["canned whole tomatoes", 1, "can (796 ml)", "pantry"], ["dry white wine", 1, "cup", "wine"], ["fish or seafood stock", 2, "cups", "pantry"],
      ["fresh parsley", 1, "bunch", "produce"], ["chili flakes", 0.5, "tsp", "staple"], ["olive oil", 3, "tbsp", "staple"]],
    steps: ["Soften onion, fennel, garlic and chili in oil, 8 min.", "Add wine and reduce, then tomatoes and stock. Simmer 15 min.",
      "Add fish chunks and mussels, cover 4 min. Add shrimp, cover 3 min more.", "Discard any closed mussels. Shower with parsley."]
  },
  // ---- Carb dinners (max 2 a week) ----
  {
    id: "vongole", name: "Spaghetti alle Vongole", region: "Campania", type: "carb", time: 25,
    tag: "Clams, garlic, chili and white wine, tossed with spaghetti. Pure Naples.",
    img: W + "5/59/Spaghetti_vongole_2.jpg", file: "Spaghetti_vongole_2.jpg", side: "Lemon zest on top",
    ing: [["spaghetti", 450, "g", "pantry"], ["littleneck clams", 1.5, "kg", "meat"], ["garlic", 4, "cloves", "produce"],
      ["fresh parsley", 1, "bunch", "produce"], ["dry white wine", 0.5, "cup", "wine"], ["lemon", 1, "", "produce"],
      ["chili flakes", 0.5, "tsp", "staple"], ["olive oil", 4, "tbsp", "staple"]],
    steps: ["Scrub clams and soak 20 min in salted water.", "Cook spaghetti 2 min short of al dente.",
      "Warm garlic and chili in oil, add clams and wine, cover until they open.", "Toss in pasta with a splash of pasta water, parsley and lemon."]
  },
  {
    id: "carbonara", name: "Spaghetti alla Carbonara", region: "Lazio", type: "carb", time: 25,
    tag: "Guanciale, egg yolks, pecorino and black pepper. No cream, ever.",
    img: T + "3/33/Espaguetis_carbonara.jpg/960px-Espaguetis_carbonara.jpg", file: "Espaguetis_carbonara.jpg", side: "Simple green salad",
    ing: [["spaghetti", 450, "g", "pantry"], ["guanciale or pancetta", 200, "g", "deli"], ["eggs", 6, "", "dairy"],
      ["pecorino romano", 100, "g", "dairy"], ["black pepper", 1, "tbsp", "staple"]],
    steps: ["Crisp diced guanciale in a cold pan brought up to medium.", "Whisk 4 yolks + 2 whole eggs with pecorino and lots of pepper.",
      "Cook spaghetti, reserve pasta water. Toss pasta in the guanciale pan off the heat.",
      "Add the egg mix and splashes of pasta water, tossing fast until glossy."]
  },
  {
    id: "lasagne", name: "Lasagne alla Bolognese", region: "Emilia-Romagna", type: "carb", time: 90,
    tag: "Layers of ragù, béchamel and parmigiano. Weekend project, weeknight leftovers.",
    img: T + "b/ba/Lasagne_-_stonesoup.jpg/960px-Lasagne_-_stonesoup.jpg", file: "Lasagne_-_stonesoup.jpg", side: "Arugula salad",
    ing: [["lasagna noodles", 1, "box", "pantry"], ["lean ground beef", 500, "g", "meat"], ["ground pork", 250, "g", "meat"],
      ["tomato passata", 1, "jar (680 ml)", "pantry"], ["yellow onion", 1, "", "produce"], ["carrot", 1, "", "produce"],
      ["celery", 1, "stalks", "produce"], ["milk", 3, "cups", "dairy"], ["butter", 4, "tbsp", "dairy"],
      ["parmigiano reggiano", 100, "g", "dairy"], ["arugula", 1, "clamshell", "produce"], ["flour", 0.25, "cup", "staple"], ["nutmeg", 1, "pinch", "staple"]],
    steps: ["Ragù: soften diced onion, carrot, celery. Brown the meats, add passata, simmer 45 min.",
      "Béchamel: melt butter, whisk in flour, add milk, simmer until thick. Season with nutmeg.",
      "Layer noodles, ragù, béchamel and parmigiano, 4–5 layers.", "Bake at 190°C / 375°F for 35 min. Rest 10 min."]
  },
  {
    id: "gnocchi", name: "Gnocchi di Ricotta con Salsiccia", region: "Tuscany", type: "carb", time: 35,
    tag: "Pillowy 20-minute ricotta gnocchi in brown butter, sage and crumbled sausage.",
    img: W + "8/86/Gnocchi_di_ricotta_burro_e_salvia.jpg", file: "Gnocchi_di_ricotta_burro_e_salvia.jpg", side: "Arugula salad",
    ing: [["ricotta", 475, "g", "dairy"], ["flour", 1.5, "cups", "staple"], ["eggs", 1, "", "dairy"], ["parmigiano reggiano", 80, "g", "dairy"],
      ["butter", 6, "tbsp", "dairy"], ["fresh sage", 1, "bunch", "produce"], ["Italian sausages", 3, "", "meat"], ["arugula", 1, "clamshell", "produce"]],
    steps: ["Mix ricotta, egg, half the parmigiano and flour into a soft dough. Roll into ropes, cut 2 cm pieces.",
      "Crumble and brown the sausage. Set aside.", "Boil gnocchi until they float, about 2 min.",
      "Brown butter with sage, toss in gnocchi and sausage, finish with parmigiano."]
  },
  {
    id: "pastafagioli", name: "Pasta e Fagioli", region: "Veneto & Campania", type: "carb", time: 40,
    tag: "Hearty bean and pasta stew with pancetta and rosemary. Better the next day.",
    img: T + "8/85/Pasta_e_fagioli_cannellini.jpg/960px-Pasta_e_fagioli_cannellini.jpg", file: "Pasta_e_fagioli_cannellini.jpg", side: "Parmigiano and good olive oil",
    ing: [["ditalini pasta", 250, "g", "pantry"], ["canned cannellini beans", 2, "cans", "pantry"], ["pancetta", 100, "g", "deli"],
      ["yellow onion", 1, "", "produce"], ["carrot", 1, "", "produce"], ["celery", 1, "stalks", "produce"],
      ["canned whole tomatoes", 1, "can (796 ml)", "pantry"], ["chicken broth", 4, "cups", "pantry"], ["fresh rosemary", 2, "sprigs", "produce"],
      ["parmigiano reggiano", 40, "g", "dairy"]],
    steps: ["Render diced pancetta, then soften onion, carrot and celery.", "Add tomatoes, beans, broth and rosemary. Simmer 15 min.",
      "Mash a ladle of beans to thicken. Add ditalini and cook until tender.", "Serve with parmigiano and a drizzle of oil."]
  },
  {
    id: "risotto", name: "Risotto con Speck e Caprino", region: "Trentino-Alto Adige", type: "carb", time: 35,
    tag: "Creamy risotto with smoky speck and tangy goat cheese.",
    img: T + "a/a5/Risotto_with_speck_and_goat_cheese_%286101067436%29.jpg/960px-Risotto_with_speck_and_goat_cheese_%286101067436%29.jpg",
    file: "Risotto_with_speck_and_goat_cheese_(6101067436).jpg", side: "Green salad",
    ing: [["arborio rice", 300, "g", "pantry"], ["speck or prosciutto", 120, "g", "deli"], ["goat cheese", 113, "g", "dairy"],
      ["shallots", 2, "", "produce"], ["dry white wine", 0.5, "cup", "wine"], ["chicken broth", 6, "cups", "pantry"],
      ["butter", 2, "tbsp", "dairy"], ["parmigiano reggiano", 50, "g", "dairy"], ["mixed greens", 1, "bag", "produce"]],
    steps: ["Crisp half the speck, set aside. Soften shallots in butter.", "Toast the rice 2 min, add wine.",
      "Add hot broth a ladle at a time, stirring, 18 min.", "Off heat, beat in parmigiano, goat cheese and remaining speck. Top with the crispy speck."]
  }
];
