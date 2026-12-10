const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#site-navigation");
const navigationOverlay = document.querySelector(".navigation-overlay");
const navigationClose = document.querySelector(".navigation-close");
const navigationHeader = navigation.querySelector(".navigation-header");
const navigationLinks = navigation.querySelector("nav");
const menuHelpToggle = document.querySelector(".menu-help-toggle");
const menuHelpBackdrop = document.querySelector(".menu-help-backdrop");
const menuHelpPanel = document.querySelector(".menu-help-panel");
const menuHelpClose = document.querySelector(".menu-help-close");
const screenContent = document.querySelector("#screen-content");
const phoneScreen = document.querySelector(".phone-screen");
const splashScreen = document.querySelector("#splash-screen");
const siteHeader = document.querySelector(".site-header");
const homeButton = document.querySelector(".brand-home-button");
const addFoodDialog = document.querySelector("#add-food-dialog");
const addFoodForm = document.querySelector("#add-food-form");
const addFoodGuideToggle = document.querySelector(".add-food-guide-toggle");
const addFoodGuidePanel = document.querySelector(".add-food-guide-panel");
const addFoodGuideClose = document.querySelector(".add-food-guide-close");
const userGuideDialog = document.querySelector("#user-guide-dialog");
const userGuideTitle = document.querySelector("#user-guide-title");
const userGuideCopy = document.querySelector("#user-guide-copy");
const userGuideClose = document.querySelector(".user-guide-close");
const foodNameInput = document.querySelector("#food-name");
const expirationDateInput = document.querySelector("#expiration-date");
const knowExpirationDateInput = document.querySelector("#know-expiration-date");
const expirationDatePanel = document.querySelector("#expiration-date-panel");
const foodCategoryInput = document.querySelector("#food-category");
const addFoodTitle = document.querySelector("#add-food-title");
const addFoodSubmit = addFoodForm.querySelector('[type="submit"]');
const deleteConfirmationDialog = document.querySelector("#delete-confirmation-dialog");
const deleteConfirmationMessage = document.querySelector("#delete-confirmation-message");
const cancelDeleteButton = document.querySelector("#cancel-delete");
const confirmDeleteButton = document.querySelector("#confirm-delete");
const categoryIcons = {
  Dairy: "🥛",
  Vegetables: "🥬",
  Fruits: "🍎",
  Meat: "🍗",
  Seafood: "🐟",
  Grains: "🌾",
  Other: "🥫",
};
const weekdays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
const dietaryPreferenceOptions = [
  "No preference",
  "Vegetarian",
  "Vegan",
  "Pescatarian",
  "Other",
];
const foodAllergyOptions = [
  "Milk",
  "Eggs",
  "Peanuts",
  "Tree Nuts",
  "Fish",
  "Shellfish",
  "Wheat",
  "Soy",
  "Sesame",
];
const dislikedIngredientOptions = [
  "Mushrooms",
  "Olives",
  "Onions",
  "Tomatoes",
  "Broccoli",
  "Peppers",
  "Eggplant",
  "Garlic",
];
const cookingTimeOptions = [
  "Under 15 minutes",
  "15–30 minutes",
  "30–60 minutes",
  "No time limit",
];
const cookingSkillOptions = ["Beginner", "Intermediate", "Advanced"];
const cookingSkillDescriptions = [
  "I'm just getting started!",
  "I can handle everyday recipes.",
  "I love trying challenging recipes.",
];
const userGuideCopyByScreen = {
  Home: "Check your available-food count, 3-day expiration total, Fridge Emergency reminder, and Use Me First list. Use Rescue My Food to find recipes for expiring ingredients.",
  "My Fridge": "Add, edit, or remove foods from your fridge. Expiration dates are optional, and foods nearing expiration are highlighted.",
  "Add Food": "Enter a food name, choose its category and quantity, and optionally add an expiration date.",
  "Fridge Emergency": "Find foods that are expiring soon and discover recipes that can help you use them.",
  "Find Recipes": "Explore personalized recipes using your fridge ingredients, dietary preferences, disliked ingredients, and additional ingredient budget.",
  "Saved Recipes": "View recipes you've bookmarked and open them whenever you need them.",
  "Smart Student Planner": "Add your classes and activities using the time picker. FridgeSOS uses your schedule to suggest suitable cooking times.",
  "Weekly Budget Predictor": "Choose your weekly food budget and the number of meals you plan to cook. FridgeSOS displays an illustrative spending estimate to help you plan your week.",
  Profile: "Set your dietary preferences, food allergies, disliked ingredients, and cooking preferences to personalize recipe suggestions.",
  "Recipe Details": "View a recipe's ingredients and instructions, and save it for later.",
  "Edit Profile": "Update the name and profile details shown in your FridgeSOS account.",
  "Dietary Preferences": "Choose your dietary preference to guide which recipes FridgeSOS recommends.",
  "Preferred Cooking Time": "Choose when you prefer to cook so suggestions can better fit your routine.",
  "Food Allergies": "Select or add food allergies to keep them out of recipe suggestions.",
  "Disliked Ingredients": "Select or add ingredients you prefer to avoid in recipe suggestions.",
  "Cooking Skill Level": "Choose your cooking skill level to tailor recipe suggestions to your experience.",
};
const cookingAvailabilitySettings = {
  earliest: "07:00",
  latest: "22:00",
  travelAfterClass: 30,
  preparationBeforeClass: 30,
  minimumWindow: 30,
};
const mealCategories = [
  {
    title: "Breakfast Time",
    emoji: "🥐",
    start: 7 * 60,
    end: 11 * 60,
    description: "Start your day with something quick.",
  },
  {
    title: "Lunch Time",
    emoji: "🍽️",
    start: 11 * 60,
    end: 15 * 60,
    description: "Take a break and prepare a delicious lunch.",
  },
  {
    title: "Snack Time",
    emoji: "🥪",
    start: 15 * 60,
    end: 18 * 60,
    description: "A little bite between activities.",
  },
  {
    title: "Dinner Time",
    emoji: "🍝",
    start: 18 * 60,
    end: 22 * 60,
    description: "Wind down with a homemade meal.",
  },
];
const ingredients = [
  { id: "spinach", category: "Vegetables", name: "Spinach", expiresInDays: 1, icon: "🥬" },
  { id: "tomatoes", category: "Vegetables", name: "Tomatoes", expiresInDays: 2, icon: "🍅" },
  { id: "milk", category: "Dairy", name: "Milk", expiresInDays: 3, icon: "🥛" },
];
let nextIngredientId = 1;
let editingIngredientId = null;
let deletingIngredientId = null;
const studentActivities = [];
let nextActivityId = 1;
let editingActivityId = null;
let dietaryPreference = null;
let preferredCookingTime = null;
let cookingSkillLevel = null;
let onboardingStep = 0;
let recipeBudget = 5;
let weeklyFoodBudget = 25;
let weeklyMeals = 7;
let recipeServings = 2;
let recipePresetServings = 2;
let recipeCustomServingsEnabled = false;
let recipeStatusTimeout;
const savedRecipes = new Set();
let foodAllergies = [];
let customFoodAllergies = [];
let draftCustomFoodAllergies = [];
let dislikedIngredients = [];
let customDislikedIngredients = [];
let draftCustomDislikedIngredients = [];
const dialogInvokerElements = new WeakMap();
const dialogInertStates = new WeakMap();
const splashInertStates = Array.from(phoneScreen.children)
  .filter((element) => element !== splashScreen)
  .map((element) => [element, element.inert]);

for (const [element] of splashInertStates) {
  element.inert = true;
}

function openPhoneDialog(dialog, initialFocus) {
  if (dialog.open) {
    return;
  }

  dialogInvokerElements.set(dialog, document.activeElement);
  dialogInertStates.set(
    dialog,
    Array.from(phoneScreen.children)
      .filter((element) => element !== dialog)
      .map((element) => [element, element.inert]),
  );
  for (const [element] of dialogInertStates.get(dialog)) {
    element.inert = true;
  }

  if (window.matchMedia("(min-width: 641px)").matches) {
    dialog.show();
  } else {
    dialog.showModal();
  }
  initialFocus.focus();
}

function restorePhoneDialog(dialog) {
  const inertStates = dialogInertStates.get(dialog);
  if (!inertStates) {
    return;
  }

  for (const [element, wasInert] of inertStates) {
    element.inert = wasInert;
  }
  dialogInertStates.delete(dialog);

  const invoker = dialogInvokerElements.get(dialog);
  dialogInvokerElements.delete(dialog);
  if (invoker instanceof HTMLElement && invoker.isConnected && !invoker.inert) {
    invoker.focus();
  }
}

function closePhoneDialog(dialog) {
  if (!dialog.open) {
    return;
  }

  if (dialog === addFoodDialog && addFoodGuidePanel.classList.contains("is-open")) {
    setAddFoodGuideOpen(false, false);
  }

  dialog.close();
  restorePhoneDialog(dialog);
  if (dialog === addFoodDialog) {
    resetAddFoodDialog();
  } else if (dialog === deleteConfirmationDialog) {
    deletingIngredientId = null;
  }
}

function configurePhoneDialog(dialog) {
  dialog.addEventListener("close", () => {
    if (!dialog.open) {
      restorePhoneDialog(dialog);
    }
  });

  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    if (dialog === addFoodDialog && addFoodGuidePanel.classList.contains("is-open")) {
      setAddFoodGuideOpen(false);
      return;
    }
    closePhoneDialog(dialog);
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      if (
        dialog === addFoodDialog &&
        addFoodGuidePanel.classList.contains("is-open")
      ) {
        setAddFoodGuideOpen(false);
        return;
      }
      closePhoneDialog(dialog);
    }
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (
        dialog === addFoodDialog &&
        addFoodGuidePanel.classList.contains("is-open") &&
        !window.matchMedia("(min-width: 641px)").matches
      ) {
        return;
      }

      event.preventDefault();
      if (
        dialog === addFoodDialog &&
        addFoodGuidePanel.classList.contains("is-open")
      ) {
        setAddFoodGuideOpen(false);
      } else {
        closePhoneDialog(dialog);
      }
      return;
    }

    if (event.key !== "Tab") {
      return;
    }

    const focusableElements = Array.from(
      dialog.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((element) =>
      element.getClientRects().length > 0 && !element.closest("[inert]"),
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (!firstElement || !lastElement) {
      event.preventDefault();
    } else if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  });
}

configurePhoneDialog(addFoodDialog);
configurePhoneDialog(deleteConfirmationDialog);
configurePhoneDialog(userGuideDialog);

function setAddFoodGuideOpen(isOpen, restoreFocus = true) {
  addFoodForm.hidden = isOpen;
  addFoodForm.inert = isOpen;
  addFoodGuidePanel.classList.toggle("is-open", isOpen);
  addFoodGuidePanel.setAttribute("aria-hidden", String(!isOpen));
  addFoodGuidePanel.inert = !isOpen;
  addFoodDialog.setAttribute(
    "aria-labelledby",
    isOpen ? "add-food-guide-title" : "add-food-title",
  );
  addFoodGuideToggle.setAttribute("aria-expanded", String(isOpen));
  addFoodGuideToggle.setAttribute(
    "aria-label",
    isOpen ? "Close Add Food User Guide" : "Open Add Food User Guide",
  );

  if (isOpen) {
    addFoodGuideClose.focus();
  } else if (restoreFocus && addFoodDialog.open) {
    addFoodGuideToggle.focus();
  }
}

function openUserGuide(screenName) {
  userGuideTitle.textContent = `${screenName} User Guide`;
  userGuideCopy.textContent = userGuideCopyByScreen[screenName] ??
    "This screen is not available yet.";
  openPhoneDialog(userGuideDialog, userGuideClose);
}

function createUserGuideButton(screenName) {
  const button = document.createElement("button");
  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");

  button.className = "user-guide-trigger";
  button.type = "button";
  button.dataset.userGuide = screenName;
  button.setAttribute("aria-label", `Open ${screenName} User Guide`);
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("aria-hidden", "true");
  circle.setAttribute("cx", "12");
  circle.setAttribute("cy", "12");
  circle.setAttribute("r", "9");
  path.setAttribute("d", "M12 11v5m0-8h.01");
  icon.append(circle, path);
  button.append(icon);
  return button;
}

function setScreenGuide(screenName) {
  screenContent.querySelector(".screen-guide-row")?.remove();
  const guideRow = document.createElement("div");
  guideRow.className = "screen-guide-row";
  guideRow.append(createUserGuideButton(screenName));
  screenContent.prepend(guideRow);
}

function showRecipeDetails(recipe, onBack) {
  screenContent.replaceChildren(createRecipeDetailsScreen(recipe, onBack));
  setScreenGuide("Recipe Details");
}

addFoodGuideToggle.addEventListener("click", () => setAddFoodGuideOpen(true));
addFoodGuideClose.addEventListener("click", () => setAddFoodGuideOpen(false));
userGuideClose.addEventListener("click", () => closePhoneDialog(userGuideDialog));
document.addEventListener(
  "click",
  (event) => {
    if (
      !addFoodDialog.open ||
      !addFoodGuidePanel.classList.contains("is-open") ||
      addFoodGuidePanel.contains(event.target)
    ) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();
    setAddFoodGuideOpen(false);
  },
  true,
);

const recipesDatabase = [
  {
    id: "rec-1",
    name: "Creamy Baked Spinach and Tomato Omelette",
    ingredients: ["Spinach", "Tomatoes", "Milk", "Eggs"],
    displayIngredients: ["2 eggs", "100g spinach", "1 tomato", "50ml milk"],
    extraCost: 2,
    steps: "1. Crack the eggs into a clean bowl, add a little milk, and whisk with a fork until fluffy.\n2. Wash the spinach thoroughly and finely chop the fresh tomatoes.\n3. Warm a nonstick pan over low heat with a little oil.\n4. Sauté the spinach until wilted, then add the tomatoes.\n5. Pour the egg mixture over the vegetables, lower the heat, and cook evenly until the omelette is set."
  },
  {
    id: "rec-2",
    name: "Tomato and Creamy Milk Pasta",
    ingredients: ["Tomatoes", "Milk", "Grains"],
    displayIngredients: ["200g pasta", "2 tomatoes", "100ml milk"],
    extraCost: 4,
    steps: "1. Fill a pot with water, season with salt, and bring it to a boil.\n2. Add the pasta and stir occasionally until al dente.\n3. Meanwhile, blend the tomatoes in a separate pan to make the sauce base.\n4. Gradually stir the milk into the tomato sauce until it becomes rich and creamy.\n5. Drain the pasta and toss it directly into the warm sauce."
  },
  {
    id: "rec-3",
    name: "Toasty Cheese and Tomato Sandwich",
    ingredients: ["Bread", "Cheese", "Tomatoes"],
    displayIngredients: ["2 slices of bread", "50g cheese", "1 tomato"],
    extraCost: 1,
    steps: "1. Lay generous slices of cheese on one slice of bread.\n2. Cut the tomato into thin rounds and layer them evenly over the cheese.\n3. Close the sandwich with the second slice of bread.\n4. Place it in a preheated sandwich press and press gently.\n5. Toast until the cheese has melted and the bread is crisp."
  },
  {
    id: "rec-4",
    name: "Classic Fried Eggs with Fresh Bread",
    ingredients: ["Eggs", "Bread"],
    displayIngredients: ["2 eggs", "2 slices of fresh bread"],
    extraCost: 1,
    steps: "1. Heat a little oil in a pan over medium heat.\n2. Carefully crack in the eggs, keeping the yolks intact.\n3. Season with salt and pepper to taste, then fry until the whites are set and the yolks are still runny.\n4. Serve immediately with plenty of fresh bread for dipping."
  },
  {
    id: "rec-5",
    name: "Fresh Spinach Salad with Cheese Cubes",
    ingredients: ["Spinach", "Cheese"],
    displayIngredients: ["100g fresh spinach", "50g cheese"],
    extraCost: 3,
    steps: "1. Wash and thoroughly dry the spinach leaves, then place them in a large salad bowl.\n2. Cut the cheese into small, even cubes.\n3. Scatter the cheese cubes over the spinach.\n4. Toss gently so the ingredients are evenly distributed."
  },
  {
    id: "rec-6",
    name: "Velvety Homemade Tomato Soup",
    ingredients: ["Tomatoes", "Milk"],
    displayIngredients: ["3 tomatoes", "100ml milk"],
    extraCost: 2,
    steps: "1. Blend the tomatoes until smooth and pour them into a small saucepan.\n2. Set the pan over medium heat and bring the tomato mixture to a gentle simmer.\n3. Lower the heat and add the milk, stirring continuously.\n4. Warm the soup through, making sure it does not stick to the bottom of the pan."
  },
  {
    id: "rec-7",
    name: "Classic Pasta with Fragrant Tomato Sauce",
    ingredients: ["Tomatoes", "Grains"],
    displayIngredients: ["200g pasta", "3 tomatoes"],
    extraCost: 2,
    steps: "1. Cook the pasta in plenty of salted boiling water until tender.\n2. In a separate pan, blend the tomatoes and simmer until excess liquid evaporates.\n3. Combine the drained pasta with the homemade tomato sauce.\n4. Toss well so the pasta absorbs the flavors, then serve."
  },
  {
    id: "rec-8",
    name: "Creamy Scrambled Eggs with Milk",
    ingredients: ["Eggs", "Milk"],
    displayIngredients: ["2 eggs", "30ml milk"],
    extraCost: 0,
    steps: "1. Crack the eggs into a bowl, add a tablespoon of milk, and whisk well.\n2. Warm a pan over low heat with a little butter or oil.\n3. Pour in the eggs and stir continuously with a spatula.\n4. Remove from the heat just before they are completely set so they stay soft and creamy."
  },
  {
    id: "rec-9",
    name: "Golden French Toast",
    ingredients: ["Eggs", "Milk", "Bread"],
    displayIngredients: ["2 eggs", "100ml milk", "2 slices of bread"],
    extraCost: 1,
    steps: "1. In a shallow dish, whisk the eggs with a little milk until combined.\n2. Dip the bread slices in the mixture and let them soak it up lightly on both sides.\n3. Heat a pan and add the soaked slices.\n4. Fry until golden brown on both sides."
  },
  {
    id: "rec-10",
    name: "Fragrant Rice with Sautéed Spinach and Tomato",
    ingredients: ["Grains", "Spinach", "Tomatoes"],
    displayIngredients: ["150g rice", "100g spinach", "1 tomato"],
    extraCost: 3,
    steps: "1. Cook the rice in a pot of lightly salted water until tender, then drain.\n2. In a large pan, sauté the spinach until wilted.\n3. Add the chopped tomatoes to the pan and cook until the flavors come together.\n4. Fold the cooked rice into the vegetables and stir gently."
  }
];
function normalizeDislikedIngredientName(value) {
  return String(value)
    .normalize("NFKC")
    .toLocaleLowerCase()
    .replace(/^[\d½¼¾⅓⅔]+\s*(?:g|kg|ml|l|tbsp|tsp|cup|cups|slices?|pieces?|cloves?|cans?)?\s*/i, "")
    .replace(/^(?:a|an)\s+/i, "")
    .replace(/[()[\]{}.,;]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function singularizeIngredientName(value) {
  const normalized = normalizeDislikedIngredientName(value);
  if (normalized.endsWith("ies") && normalized.length > 4) {
    return `${normalized.slice(0, -3)}y`;
  }
  if (normalized.endsWith("s") && !normalized.endsWith("ss")) {
    return normalized.slice(0, -1);
  }
  return normalized;
}

function getRecipeIngredientNames(recipe) {
  const sources = [
    ...(Array.isArray(recipe.ingredients) ? recipe.ingredients : []),
    ...(Array.isArray(recipe.displayIngredients) ? recipe.displayIngredients : []),
  ];
  return sources
    .map(normalizeDislikedIngredientName)
    .map(singularizeIngredientName)
    .filter(Boolean);
}

function ingredientMatchesPreference(recipeIngredientName, preferenceName) {
  const ingredient = singularizeIngredientName(recipeIngredientName);
  const preference = singularizeIngredientName(preferenceName);
  if (!ingredient || !preference) {
    return false;
  }
  if (ingredient === preference) {
    return true;
  }
  if (preference.length < 3) {
    return false;
  }
  const escapedPreference = preference.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^a-z])${escapedPreference}([^a-z]|$)`, "i").test(ingredient);
}

function recipeContainsRestrictedIngredient(recipe, restrictions) {
  if (!Array.isArray(restrictions) || restrictions.length === 0) {
    return false;
  }
  const recipeIngredients = getRecipeIngredientNames(recipe);
  return restrictions.some((restriction) =>
    recipeIngredients.some((ingredient) =>
      ingredientMatchesPreference(ingredient, restriction),
    ),
  );
}

let profileDetails = {
  name: "",
  username: "",
  gender: "",
  selfDescribedGender: "",
};
const homeScreenContent = Array.from(screenContent.children, (element) =>
  element.cloneNode(true),
);

function getExpirationDate(daysFromToday) {
  const expirationDate = new Date();
  expirationDate.setHours(0, 0, 0, 0);
  expirationDate.setDate(expirationDate.getDate() + daysFromToday);
  return expirationDate;
}

function getTodayDateString() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseLocalDate(dateString) {
  if (typeof dateString !== "string" || dateString.trim() === "") {
    return null;
  }
  const [year, month, day] = dateString.split("-").map(Number);
  if (
    !Number.isInteger(year) ||
    !Number.isInteger(month) ||
    !Number.isInteger(day)
  ) {
    return null;
  }
  const expirationDate = new Date(year, month - 1, day);
  expirationDate.setHours(0, 0, 0, 0);
  if (
    expirationDate.getFullYear() !== year ||
    expirationDate.getMonth() !== month - 1 ||
    expirationDate.getDate() !== day
  ) {
    return null;
  }
  return expirationDate;
}

function formatLocalDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getDaysUntilDate(dateString) {
  const expirationDate = parseLocalDate(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((expirationDate - today) / 86_400_000);
}

function getDaysUntilExpiration(expirationDate) {
  if (
    !(expirationDate instanceof Date) ||
    Number.isNaN(expirationDate.getTime())
  ) {
    return null;
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((expirationDate - today) / 86_400_000);
}

function getSortedIngredients() {
  return ingredients
    .map((ingredient) => {
      let expirationDate = null;
      if (typeof ingredient.expirationDate === "string" && ingredient.expirationDate) {
        expirationDate = parseLocalDate(ingredient.expirationDate);
      } else if (
        ingredient.expirationDate !== null &&
        ingredient.expirationDate !== "" &&
        Number.isInteger(ingredient.expiresInDays) &&
        typeof ingredient.expirationDate === "undefined"
      ) {
        expirationDate = getExpirationDate(ingredient.expiresInDays);
      }
      return { ...ingredient, expirationDate };
    })
    .sort((first, second) => {
      if (!first.expirationDate && !second.expirationDate) {
        return 0;
      }
      if (!first.expirationDate) {
        return 1;
      }
      if (!second.expirationDate) {
        return -1;
      }
      return first.expirationDate - second.expirationDate;
    });
}

function getExpiringSoonIngredients() {
  return getSortedIngredients().filter((ingredient) => {
    if (!(ingredient.expirationDate instanceof Date)) {
      return false;
    }
    const daysUntilExpiration = getDaysUntilExpiration(ingredient.expirationDate);
    return daysUntilExpiration >= 0 && daysUntilExpiration <= 3;
  });
}

function updateFridgeEmergency() {
  const message = screenContent.querySelector("#fridge-emergency-message");
  const card = screenContent.querySelector(".fridge-emergency");

  if (!message || !card) {
    return;
  }

  const expiringSoonCount = getExpiringSoonIngredients().length;
  message.textContent =
    expiringSoonCount === 0
      ? "Your fridge is in the clear. Nice job keeping food from going to waste!"
      : "Let's turn your soon-to-expire ingredients into something delicious.";
  card.classList.toggle("is-all-clear", expiringSoonCount === 0);
}

function renderUseFirst() {
  const ingredientList = screenContent.querySelector("#ingredient-list");

  if (!ingredientList) {
    return;
  }

  const expiringSoon = getExpiringSoonIngredients();
  updateFridgeEmergency();

  if (expiringSoon.length === 0) {
    const emptyState = document.createElement("li");
    emptyState.className = "ingredient-empty-state";
    emptyState.textContent = "Nothing expiring soon! Your fridge is looking fresh.";
    ingredientList.replaceChildren(emptyState);
    return;
  }

  ingredientList.replaceChildren(
    ...expiringSoon.map((ingredient) => {
      const item = document.createElement("li");
      const icon = document.createElement("span");
      const details = document.createElement("span");
      const name = document.createElement("span");
      const expiration = document.createElement("span");
      const daysUntilExpiration = getDaysUntilExpiration(ingredient.expirationDate);

      item.className = "ingredient-item";
      icon.className = "ingredient-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = ingredient.icon;
      details.className = "ingredient-details";
      name.className = "ingredient-name";
      name.textContent = ingredient.name;
      expiration.className = "ingredient-expiration";
      expiration.textContent =
        daysUntilExpiration === 0
          ? "Expires today"
          : daysUntilExpiration === 1
            ? "Expires tomorrow"
            : `Expires in ${daysUntilExpiration} days`;
      details.append(name, expiration);
      item.append(icon, details);
      return item;
    }),
  );
}

function renderFridgeIngredients(container, count) {
  const sortedIngredients = getSortedIngredients();
  count.textContent = `${ingredients.length} ${
    ingredients.length === 1 ? "ingredient" : "ingredients"
  } available`;

  container.replaceChildren(
    ...sortedIngredients.map((ingredient) => {
      const card = document.createElement("article");
      const icon = document.createElement("span");
      const name = document.createElement("h3");
      const expiration = document.createElement("p");
      const actions = document.createElement("div");
      const editButton = createIngredientAction("edit", ingredient);
      const deleteButton = createIngredientAction("delete", ingredient);
      const hasKnownExpiration =
        ingredient.expirationDate instanceof Date &&
        !Number.isNaN(ingredient.expirationDate.getTime());
      const daysRemaining = hasKnownExpiration
        ? getDaysUntilExpiration(ingredient.expirationDate)
        : null;

      card.className = "fridge-ingredient-card";
      card.dataset.ingredientId = ingredient.id;
      icon.className = "fridge-ingredient-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = ingredient.icon;
      name.className = "fridge-ingredient-name";
      name.textContent = ingredient.name;
      expiration.className = "fridge-ingredient-expiration";
      if (!hasKnownExpiration) {
        expiration.textContent = "No expiration date";
        expiration.classList.add("is-unknown");
        card.classList.add("is-expiration-unknown");
      } else if (daysRemaining === 1) {
        expiration.textContent = "1 day remaining";
      } else {
        expiration.textContent = `${daysRemaining} days remaining`;
      }
      actions.className = "fridge-ingredient-actions";
      actions.append(editButton, deleteButton);
      card.append(icon, name, expiration, actions);
      return card;
    }),
  );
}

function createIngredientAction(action, ingredient) {
  const button = document.createElement("button");
  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  const isEdit = action === "edit";

  button.className = `ingredient-action ingredient-action-${action}`;
  button.type = "button";
  button.dataset.ingredientAction = action;
  button.dataset.ingredientId = ingredient.id;
  button.setAttribute(
    "aria-label",
    `${isEdit ? "Edit" : "Delete"} ${ingredient.name}`,
  );
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("aria-hidden", "true");
  path.setAttribute(
    "d",
    isEdit
      ? "m16 4 4 4M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16l-1 4Z"
      : "M3 6h18m-2 0-.9 14H5.9L5 6m4 0V4h6v2m-5 4v6m4-6v6",
  );
  icon.append(path);
  button.append(icon);
  return button;
}

function updateFridgeCount() {
  const ingredientCount = screenContent.querySelector("#ingredient-count");
  const expiringIngredientCount = screenContent.querySelector(
    "#expiring-ingredient-count",
  );

  if (ingredientCount) {
    ingredientCount.textContent = ingredients.length;
  }

  if (expiringIngredientCount) {
    const expiringCount = getExpiringSoonIngredients().length;
    expiringIngredientCount.textContent = `${expiringCount} food${
      expiringCount === 1 ? "" : "s"
    } expiring in the next 3 days`;
  }
}

function refreshIngredientViews() {
  const ingredientGrid = screenContent.querySelector(".fridge-ingredient-grid");
  const ingredientCount = screenContent.querySelector(".fridge-ingredient-count");
  const homeEmergencyCard = homeScreenContent.find((element) =>
    element.matches(".fridge-emergency"),
  );

  if (ingredientGrid && ingredientCount) {
    renderFridgeIngredients(ingredientGrid, ingredientCount);
  }

  if (homeEmergencyCard) {
    updateFridgeEmergency(homeEmergencyCard);
  }

  updateFridgeCount();
  renderUseFirst();
}

function openAddFoodDialog(ingredient = null) {
  editingIngredientId = ingredient?.id ?? null;
  addFoodForm.reset();
  foodNameInput.setCustomValidity("");
  expirationDateInput.setCustomValidity("");
  expirationDateInput.min = getTodayDateString();
  knowExpirationDateInput.checked = false;
  expirationDatePanel.hidden = true;
  expirationDateInput.disabled = true;
  expirationDateInput.required = false;
  addFoodTitle.textContent = editingIngredientId ? "Edit Food" : "Add Food";
  addFoodSubmit.textContent = editingIngredientId ? "Save Changes" : "Add to My Fridge";

  if (ingredient) {
    foodCategoryInput.value = ingredient.category;
    foodNameInput.value = ingredient.name;
    const knownDate =
      typeof ingredient.expirationDate === "string" &&
      ingredient.expirationDate
        ? ingredient.expirationDate
        : null;
    if (knownDate) {
      knowExpirationDateInput.checked = true;
      expirationDatePanel.hidden = false;
      expirationDateInput.disabled = false;
      expirationDateInput.required = true;
      expirationDateInput.value = knownDate;
    } else if (
      Number.isInteger(ingredient.expiresInDays) &&
      ingredient.expirationDate !== null
    ) {
      knowExpirationDateInput.checked = true;
      expirationDatePanel.hidden = false;
      expirationDateInput.disabled = false;
      expirationDateInput.required = true;
      expirationDateInput.value = formatLocalDate(
        getExpirationDate(ingredient.expiresInDays),
      );
    }
  }

  openPhoneDialog(addFoodDialog, foodCategoryInput);
}

function resetAddFoodDialog() {
  editingIngredientId = null;
  addFoodForm.reset();
  foodNameInput.setCustomValidity("");
  expirationDateInput.setCustomValidity("");
  expirationDateInput.disabled = true;
  expirationDateInput.required = false;
  expirationDatePanel.hidden = true;
  knowExpirationDateInput.checked = false;
  addFoodTitle.textContent = "Add Food";
  addFoodSubmit.textContent = "Add to My Fridge";
}

function createProfileIcon(pathData, className = "profile-setting-icon") {
  const iconContainer = document.createElement("span");
  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");

  iconContainer.className = className;
  iconContainer.setAttribute("aria-hidden", "true");
  icon.setAttribute("viewBox", "0 0 24 24");
  path.setAttribute("d", pathData);
  icon.append(path);
  iconContainer.append(icon);
  return iconContainer;
}

function createProfileBackButton(destination = "Home") {
  const backButton = document.createElement("button");
  const backIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const backPath = document.createElementNS("http://www.w3.org/2000/svg", "path");

  backButton.className = "screen-back-button";
  backButton.type = "button";
  backButton.dataset.screen = destination;
  backButton.setAttribute(
    "aria-label",
    destination === "Home" ? "Back to Home" : "Back to Profile",
  );
  backIcon.setAttribute("viewBox", "0 0 24 24");
  backIcon.setAttribute("aria-hidden", "true");
  backPath.setAttribute("d", "m15 18-6-6 6-6M9 12h11");
  backIcon.append(backPath);
  backButton.append(backIcon);
  return backButton;
}

function createProfileScreen() {
  const profileScreen = document.createElement("section");
  const heading = document.createElement("h2");
  const profileCard = document.createElement("div");
  const profileDetailsContainer = document.createElement("div");
  const profileName = document.createElement("h3");
  const profileUsername = document.createElement("p");
  const editProfileButton = document.createElement("button");
  const settings = document.createElement("div");
  const profileIcon = createProfileIcon(
    "M20 21a8 8 0 0 0-16 0m8-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
    "profile-avatar",
  );
  const settingItems = [
    { label: "Dietary Preferences", icon: "M20 4c-8 0-14 4-14 11a5 5 0 0 0 5 5c7 0 11-6 9-16ZM5 20c2-5 5-8 10-11", setting: "dietary-preferences", value: dietaryPreference },
    { label: "Preferred Cooking Time", icon: "M12 8v4l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z", setting: "cooking-time", value: preferredCookingTime },
    {
      label: "Disliked Ingredients",
      icon: "M12 21s-7-4.2-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 5.8-7 10-7 10Zm-3-9h6",
      setting: "disliked-ingredients",
      value: [...dislikedIngredients, ...customDislikedIngredients].join(", ") || "None",
    },
    {
      label: "Food Allergies",
      icon: "M12 3 3 20h18L12 3Zm0 6v5m0 3h.01",
      setting: "food-allergies",
      value: [...foodAllergies, ...customFoodAllergies].join(", ") || "None",
    },
    {
      label: "Cooking Skill Level",
      icon: "M4 21h16M6 17h12l-1-8H7l-1 8Zm3-8V6a3 3 0 0 1 6 0v3m2-3 2-2",
      setting: "cooking-skill",
      value: cookingSkillLevel,
    },
  ];

  profileScreen.className = "profile-screen";
  heading.textContent = "My Profile";
  profileCard.className = "profile-card";
  profileDetailsContainer.className = "profile-card-details";
  profileName.className = "profile-name";
  profileName.textContent = profileDetails.name || "Guest User";
  profileUsername.className = "profile-username";
  profileUsername.textContent = profileDetails.username
    ? `@${profileDetails.username}`
    : "";
  profileUsername.hidden = !profileDetails.username;
  editProfileButton.className = "edit-profile-button";
  editProfileButton.type = "button";
  editProfileButton.dataset.screen = "Edit Profile";
  editProfileButton.textContent = "Edit Profile";
  profileDetailsContainer.append(profileName, profileUsername, editProfileButton);
  profileCard.append(profileIcon, profileDetailsContainer);
  settings.className = "profile-settings";

  for (const setting of settingItems) {
    const isInteractiveSetting = Boolean(setting.setting);
    const row = document.createElement(isInteractiveSetting ? "button" : "div");
    const label = document.createElement("span");
    const arrow = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const arrowPath = document.createElementNS("http://www.w3.org/2000/svg", "path");

    row.className = "profile-setting-row";
    if (isInteractiveSetting) {
      row.type = "button";
      row.dataset.profileSetting = setting.setting;
    }
    label.className = "profile-setting-label";
    label.textContent = setting.label;
    if (isInteractiveSetting && setting.value) {
      const savedPreference = document.createElement("span");
      savedPreference.className = "profile-setting-value";
      savedPreference.textContent = setting.value;
      label.append(savedPreference);
    }
    arrow.setAttribute("viewBox", "0 0 24 24");
    arrow.setAttribute("aria-hidden", "true");
    arrow.classList.add("profile-setting-arrow");
    arrowPath.setAttribute("d", "m9 18 6-6-6-6");
    arrow.append(arrowPath);
    row.append(createProfileIcon(setting.icon), label, arrow);
    settings.append(row);
  }

  profileScreen.append(createProfileBackButton(), heading, profileCard, settings);
  return profileScreen;
}

function createEditProfileScreen() {
  const editProfileScreen = document.createElement("section");
  const heading = document.createElement("h2");
  const form = document.createElement("form");
  const nameLabel = document.createElement("label");
  const nameInput = document.createElement("input");
  const usernameLabel = document.createElement("label");
  const usernameInput = document.createElement("input");
  const genderLabel = document.createElement("label");
  const genderSelect = document.createElement("select");
  const genderPlaceholder = document.createElement("option");
  const genderChoices = [
    "Female",
    "Male",
    "Non-binary",
    "Prefer not to say",
    "Self-describe",
  ];
  const selfDescriptionField = document.createElement("div");
  const selfDescriptionLabel = document.createElement("label");
  const selfDescriptionInput = document.createElement("input");
  const saveButton = document.createElement("button");

  editProfileScreen.className = "dietary-preferences-screen";
  heading.textContent = "Edit Profile";
  form.className = "edit-profile-form";
  form.dataset.form = "edit-profile";

  nameLabel.htmlFor = "profile-name";
  nameLabel.textContent = "Name";
  nameInput.id = "profile-name";
  nameInput.name = "name";
  nameInput.type = "text";
  nameInput.autocomplete = "name";
  nameInput.required = true;
  nameInput.value = profileDetails.name;

  usernameLabel.htmlFor = "profile-username";
  usernameLabel.textContent = "Username";
  usernameInput.id = "profile-username";
  usernameInput.name = "username";
  usernameInput.type = "text";
  usernameInput.autocomplete = "username";
  usernameInput.required = true;
  usernameInput.value = profileDetails.username;

  genderLabel.htmlFor = "profile-gender";
  genderLabel.textContent = "Gender (optional)";
  genderSelect.id = "profile-gender";
  genderSelect.name = "gender";
  genderPlaceholder.value = "";
  genderPlaceholder.textContent = "Select an option";
  genderSelect.append(genderPlaceholder);
  for (const gender of genderChoices) {
    const option = document.createElement("option");
    option.value = gender;
    option.textContent = gender;
    genderSelect.append(option);
  }
  genderSelect.value = profileDetails.gender;

  selfDescriptionField.className = "edit-profile-self-description";
  selfDescriptionField.hidden = profileDetails.gender !== "Self-describe";
  selfDescriptionLabel.htmlFor = "profile-self-described-gender";
  selfDescriptionLabel.textContent = "Describe your gender (optional)";
  selfDescriptionInput.id = "profile-self-described-gender";
  selfDescriptionInput.name = "selfDescribedGender";
  selfDescriptionInput.type = "text";
  selfDescriptionInput.autocomplete = "off";
  selfDescriptionInput.value = profileDetails.selfDescribedGender;
  selfDescriptionField.append(selfDescriptionLabel, selfDescriptionInput);

  saveButton.className = "dietary-preferences-save";
  saveButton.type = "submit";
  saveButton.textContent = "Save Profile";
  form.append(
    nameLabel,
    nameInput,
    usernameLabel,
    usernameInput,
    genderLabel,
    genderSelect,
    selfDescriptionField,
    saveButton,
  );
  editProfileScreen.append(
    createProfileBackButton("Profile"),
    heading,
    form,
  );
  return editProfileScreen;
}

function createDietaryPreferencesScreen() {
  return createPreferenceScreen({
    title: "Dietary Preferences",
    question: "What type of diet do you follow?",
    formName: "dietary-preferences",
    inputName: "dietaryPreference",
    saveLabel: "Save Preferences",
    selectedValue: dietaryPreference ?? "No preference",
    options: dietaryPreferenceOptions,
  });
}

function createCookingTimeScreen() {
  return createPreferenceScreen({
    title: "Preferred Cooking Time",
    question: "How much time do you usually have to cook?",
    formName: "cooking-time",
    inputName: "cookingTime",
    saveLabel: "Save Preference",
    selectedValue: preferredCookingTime,
    options: cookingTimeOptions,
  });
}

function createCookingSkillScreen() {
  return createPreferenceScreen({
    title: "Cooking Skill Level",
    question: "How experienced are you in the kitchen?",
    formName: "cooking-skill",
    inputName: "cookingSkill",
    saveLabel: "Save Preference",
    selectedValue: cookingSkillLevel,
    options: cookingSkillOptions,
    descriptions: cookingSkillDescriptions,
  });
}

function createFoodAllergiesScreen() {
  draftCustomFoodAllergies = [...customFoodAllergies];
  const preferenceScreen = createPreferenceScreen({
    title: "Food Allergies",
    question: "Select any ingredients you're allergic to.",
    formName: "food-allergies",
    inputName: "foodAllergies",
    inputType: "checkbox",
    saveLabel: "Save Allergies",
    selectedValues: foodAllergies,
    options: foodAllergyOptions,
  });
  const form = preferenceScreen.querySelector(".dietary-preferences-form");
  const customSection = document.createElement("section");
  const customHeading = document.createElement("h3");
  const customEntry = document.createElement("div");
  const customInput = document.createElement("input");
  const addButton = document.createElement("button");
  const customError = document.createElement("p");
  const customTags = document.createElement("ul");

  customSection.className = "custom-allergies";
  customHeading.textContent = "Other Allergies";
  customEntry.className = "custom-allergy-entry";
  customInput.className = "custom-allergy-input";
  customInput.type = "text";
  customInput.placeholder = "e.g. Strawberries";
  customInput.setAttribute("aria-label", "Other allergy");
  customInput.autocomplete = "off";
  addButton.className = "custom-allergy-add";
  addButton.type = "button";
  addButton.textContent = "+ Add Allergy";
  customError.className = "custom-allergy-error";
  customError.setAttribute("aria-live", "polite");
  customTags.className = "custom-allergy-tags";
  customTags.setAttribute("aria-label", "Custom allergies");
  customEntry.append(customInput, addButton);
  customSection.append(customHeading, customEntry, customError, customTags);
  form.insertBefore(customSection, form.querySelector(".dietary-preferences-save"));
  renderCustomAllergyTags(customTags, draftCustomFoodAllergies);
  return preferenceScreen;
}

function createDislikedIngredientsScreen() {
  draftCustomDislikedIngredients = [...customDislikedIngredients];
  const preferenceScreen = createPreferenceScreen({
    title: "Disliked Ingredients",
    question: "Tell us what you don't like eating!",
    formName: "disliked-ingredients",
    inputName: "dislikedIngredients",
    inputType: "checkbox",
    saveLabel: "Save Disliked Ingredients",
    selectedValues: dislikedIngredients,
    options: dislikedIngredientOptions,
  });
  const form = preferenceScreen.querySelector(".dietary-preferences-form");
  const customSection = document.createElement("section");
  const customHeading = document.createElement("h3");
  const customEntry = document.createElement("div");
  const customInput = document.createElement("input");
  const addButton = document.createElement("button");
  const customError = document.createElement("p");
  const customTags = document.createElement("ul");

  customSection.className = "custom-allergies custom-disliked-ingredients";
  customHeading.textContent = "Other Disliked Ingredients";
  customEntry.className = "custom-allergy-entry";
  customInput.className = "custom-allergy-input";
  customInput.type = "text";
  customInput.placeholder = "e.g. Cilantro";
  customInput.setAttribute("aria-label", "Other disliked ingredient");
  customInput.autocomplete = "off";
  addButton.className = "custom-allergy-add";
  addButton.type = "button";
  addButton.textContent = "+ Add Ingredient";
  customError.className = "custom-allergy-error";
  customError.setAttribute("aria-live", "polite");
  customTags.className = "custom-allergy-tags";
  customTags.setAttribute("aria-label", "Custom disliked ingredients");
  customEntry.append(customInput, addButton);
  customSection.append(customHeading, customEntry, customError, customTags);
  form.insertBefore(customSection, form.querySelector(".dietary-preferences-save"));
  renderCustomDislikedIngredientTags(
    customTags,
    draftCustomDislikedIngredients,
  );
  return preferenceScreen;
}

function renderCustomDislikedIngredientTags(container, ingredients) {
  container.replaceChildren(
    ...ingredients.map((ingredient, index) => {
      const tag = document.createElement("li");
      const name = document.createElement("span");
      const removeButton = document.createElement("button");

      tag.className = "custom-allergy-tag";
      name.textContent = ingredient;
      removeButton.className = "custom-allergy-remove";
      removeButton.type = "button";
      removeButton.dataset.removeDislikedIngredient = String(index);
      removeButton.setAttribute("aria-label", `Remove ${ingredient}`);
      removeButton.textContent = "×";
      tag.append(name, removeButton);
      return tag;
    }),
  );
}

function renderCustomAllergyTags(container, allergies) {
  container.replaceChildren(
    ...allergies.map((allergy, index) => {
      const tag = document.createElement("li");
      const name = document.createElement("span");
      const removeButton = document.createElement("button");

      tag.className = "custom-allergy-tag";
      name.textContent = allergy;
      removeButton.className = "custom-allergy-remove";
      removeButton.type = "button";
      removeButton.dataset.removeAllergy = String(index);
      removeButton.setAttribute("aria-label", `Remove ${allergy}`);
      removeButton.textContent = "×";
      tag.append(name, removeButton);
      return tag;
    }),
  );
}

function createRecipesScreen() {
  const recipesScreen = document.createElement("section");
  const heading = document.createElement("h2");
  const subtitle = document.createElement("p");
  const form = document.createElement("form");
  const budgetField = document.createElement("div");
  const budgetLabel = document.createElement("label");
  const budgetValue = document.createElement("output");
  const budgetInput = document.createElement("input");
  const budgetHint = document.createElement("p");
  const servingsField = document.createElement("div");
  const servingsLabel = document.createElement("label");
  const servingsSelect = document.createElement("select");
  const customServingsToggleLabel = document.createElement("label");
  const customServingsToggle = document.createElement("input");
  const customServingsLabel = document.createElement("label");
  const customServingsPanel = document.createElement("div");
  const customServingsInput = document.createElement("input");
  const customServingsError = document.createElement("p");
  const servingsOptions = [1, 2, 3, 4].map((servings) => {
    const option = document.createElement("option");
    option.value = String(servings);
    option.textContent = String(servings);
    return option;
  });
  const profileCard = document.createElement("aside");
  const profileHeading = document.createElement("h3");
  const profileMessage = document.createElement("p");
  const profileList = document.createElement("ul");
  const profilePreferences = [
    ["Dietary preferences", dietaryPreference || "Not set"],
    [
      "Disliked ingredients",
      [...dislikedIngredients, ...customDislikedIngredients].join(", ") || "None",
    ],
    [
      "Food allergies",
      [...foodAllergies, ...customFoodAllergies].join(", ") || "None",
    ],
    ["Preferred cooking time", preferredCookingTime || "Not set"],
    ["Cooking skill level", cookingSkillLevel || "Not set"],
  ];
  const submitButton = document.createElement("button");
  const status = document.createElement("p");

  recipesScreen.className = "recipes-screen";
  heading.textContent = "Let's rescue your food!";
  subtitle.className = "recipes-subtitle";
  subtitle.textContent = "Tell us a little about today's meal.";

  form.className = "recipes-form";
  form.dataset.form = "recipe-personalization";

  budgetField.className = "recipe-form-field";
  budgetLabel.htmlFor = "recipe-budget";
  budgetLabel.textContent = "Extra Ingredients Budget";
  budgetValue.id = "recipe-budget-value";
  budgetValue.htmlFor = "recipe-budget";
  budgetValue.className = "recipe-budget-value";
  budgetValue.setAttribute("aria-live", "polite");
  budgetValue.textContent = `€${recipeBudget}`;
  budgetInput.id = "recipe-budget";
  budgetInput.name = "budget";
  budgetInput.type = "range";
  budgetInput.min = "0";
  budgetInput.max = "20";
  budgetInput.step = "1";
  budgetInput.value = String(recipeBudget);
  budgetInput.setAttribute("aria-describedby", "recipe-budget-hint");
  const updateBudget = () => {
    recipeBudget = Number(budgetInput.value);
    budgetValue.textContent = `€${budgetInput.value}`;
  };
  budgetInput.addEventListener("input", updateBudget);
  budgetInput.addEventListener("change", updateBudget);
  budgetHint.id = "recipe-budget-hint";
  budgetHint.className = "recipe-form-hint";
  budgetHint.textContent = "€0 means no additional shopping.";
  budgetField.append(budgetLabel, budgetValue, budgetInput, budgetHint);

  servingsField.className = "recipe-form-field";
  servingsLabel.htmlFor = "recipe-servings";
  servingsLabel.textContent = "Number of Servings";
  servingsSelect.id = "recipe-servings";
  servingsSelect.name = "servings";
  servingsSelect.setAttribute("aria-label", "Number of servings");
  servingsSelect.append(...servingsOptions);
  servingsSelect.value = String(recipePresetServings);
  customServingsToggleLabel.className = "recipe-custom-toggle";
  customServingsToggle.id = "recipe-custom-servings-toggle";
  customServingsToggle.name = "customServingsEnabled";
  customServingsToggle.type = "checkbox";
  customServingsToggle.checked = recipeCustomServingsEnabled;
  customServingsToggleLabel.htmlFor = customServingsToggle.id;
  customServingsToggleLabel.append(
    customServingsToggle,
    document.createTextNode("Custom number of servings"),
  );
  customServingsPanel.className = "recipe-custom-servings-panel";
  customServingsPanel.classList.toggle("is-open", recipeCustomServingsEnabled);
  customServingsPanel.setAttribute(
    "aria-hidden",
    String(!recipeCustomServingsEnabled),
  );
  customServingsPanel.inert = !recipeCustomServingsEnabled;
  customServingsLabel.htmlFor = "recipe-custom-servings";
  customServingsLabel.textContent = "Custom servings";
  customServingsInput.id = "recipe-custom-servings";
  customServingsInput.name = "customServings";
  customServingsInput.type = "number";
  customServingsInput.min = "1";
  customServingsInput.step = "1";
  customServingsInput.required = recipeCustomServingsEnabled;
  customServingsInput.disabled = !recipeCustomServingsEnabled;
  customServingsInput.inputMode = "numeric";
  customServingsInput.value = String(recipeServings);
  customServingsInput.setAttribute("aria-describedby", "recipe-custom-servings-error");
  customServingsError.id = "recipe-custom-servings-error";
  customServingsError.className = "recipe-servings-error";
  customServingsError.setAttribute("aria-live", "polite");
  customServingsPanel.append(
    customServingsLabel,
    customServingsInput,
    customServingsError,
  );
  servingsSelect.addEventListener("change", () => {
    const selectedServings = Number(servingsSelect.value);
    if (Number.isInteger(selectedServings) && selectedServings >= 1) {
      recipePresetServings = selectedServings;
      recipeServings = selectedServings;
      recipeCustomServingsEnabled = false;
      customServingsToggle.checked = false;
      customServingsInput.value = String(selectedServings);
      customServingsInput.required = false;
      customServingsInput.disabled = true;
      customServingsPanel.classList.remove("is-open");
      customServingsPanel.setAttribute("aria-hidden", "true");
      customServingsPanel.inert = true;
      customServingsError.textContent = "";
    }
  });
  customServingsToggle.addEventListener("change", () => {
    recipeCustomServingsEnabled = customServingsToggle.checked;
    customServingsInput.disabled = !recipeCustomServingsEnabled;
    customServingsInput.required = recipeCustomServingsEnabled;
    customServingsPanel.classList.toggle(
      "is-open",
      recipeCustomServingsEnabled,
    );
    customServingsPanel.setAttribute(
      "aria-hidden",
      String(!recipeCustomServingsEnabled),
    );
    customServingsPanel.inert = !recipeCustomServingsEnabled;
    customServingsError.textContent = "";
    customServingsInput.setCustomValidity("");

    if (recipeCustomServingsEnabled) {
      customServingsInput.focus();
    } else {
      recipeServings = recipePresetServings;
    }
  });
  customServingsInput.addEventListener("input", () => {
    customServingsInput.setCustomValidity("");
    customServingsError.textContent = "";
    const selectedServings = customServingsInput.valueAsNumber;
    if (
      Number.isInteger(selectedServings) &&
      selectedServings >= 1
    ) {
      recipeServings = selectedServings;
    }
  });
  customServingsInput.addEventListener("invalid", () => {
    customServingsError.textContent =
      "Enter a whole number of servings, starting at 1.";
    customServingsInput.setCustomValidity(
      "Enter a whole number of servings, starting at 1.",
    );
  });
  servingsField.append(
    servingsLabel,
    servingsSelect,
    customServingsToggleLabel,
    customServingsPanel,
  );

  profileCard.className = "recipe-profile-card";
  profileHeading.textContent = "Your Profile, your way";
  profileMessage.textContent =
    "Dietary preferences, disliked ingredients, food allergies, preferred cooking time, and cooking skill level will be taken from your existing Profile settings.";
  profileList.className = "recipe-profile-list";

  for (const [label, value] of profilePreferences) {
    const item = document.createElement("li");
    const preferenceName = document.createElement("span");
    const preferenceValue = document.createElement("span");

    preferenceName.textContent = label;
    preferenceValue.textContent = value;
    item.append(preferenceName, preferenceValue);
    profileList.append(item);
  }

  profileCard.append(profileHeading, profileMessage, profileList);

  submitButton.className = "recipes-submit";
  submitButton.type = "submit";
  submitButton.textContent = "Find My Recipes";
  status.className = "recipes-status";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");

  form.append(budgetField, servingsField, profileCard, submitButton, status);
  recipesScreen.append(
    createProfileBackButton(),
    heading,
    subtitle,
    form,
  );
  return recipesScreen;
}

function updateRecipeSaveButton(button, recipe) {
  const isSaved = savedRecipes.has(recipe.id);
  button.classList.toggle("is-saved", isSaved);
  button.setAttribute("aria-pressed", String(isSaved));
  button.setAttribute(
    "aria-label",
    isSaved
      ? `Remove ${recipe.name} from saved recipes`
      : `Save ${recipe.name}`,
  );
  button.textContent = isSaved ? "♥ Saved" : "♡ Save";
}

function createRecipeSaveButton(recipe, onChange = () => {}) {
  const button = document.createElement("button");
  button.className = "recipe-save-button";
  button.type = "button";
  updateRecipeSaveButton(button, recipe);
  button.addEventListener("click", () => {
    if (savedRecipes.has(recipe.id)) {
      savedRecipes.delete(recipe.id);
    } else {
      savedRecipes.add(recipe.id);
    }

    updateRecipeSaveButton(button, recipe);
    onChange(savedRecipes.has(recipe.id));
  });
  return button;
}

function createRecipeCard(recipe, openRecipe, onSaveChange = () => {}) {
  const card = document.createElement("article");
  const cardHeader = document.createElement("div");
  const saveButton = createRecipeSaveButton(recipe, onSaveChange);
  const openButton = document.createElement("button");
  const title = document.createElement("h3");
  const costBadge = document.createElement("span");
  const ingredients = document.createElement("p");

  card.className = "recipe-card";
  cardHeader.className = "recipe-card-header";
  openButton.className = "recipe-card-open";
  openButton.type = "button";
  openButton.setAttribute("aria-label", `View ${recipe.name}`);
  title.className = "recipe-card-title";
  title.textContent = recipe.name;
  costBadge.className = "recipe-cost-badge";
  costBadge.textContent = recipe.extraCost === 0
    ? "No extra cost"
    : `Additional cost: €${recipe.extraCost}`;
  ingredients.className = "recipe-card-ingredients";
  ingredients.textContent = `Ingredients: ${recipe.displayIngredients.join(", ")}`;

  cardHeader.append(title, saveButton);
  openButton.append(costBadge, ingredients);
  openButton.addEventListener("click", () => openRecipe(recipe));
  card.append(cardHeader, openButton);
  return card;
}

function createRecipeDetailsScreen(recipe, onBack) {
  const detailScreen = document.createElement("section");
  const detailBack = createProfileBackButton();
  const detailHeading = document.createElement("h2");
  const detailCost = document.createElement("p");
  const saveButton = createRecipeSaveButton(recipe);
  const ingredientsHeading = document.createElement("h3");
  const ingredientsList = document.createElement("ul");
  const stepsHeading = document.createElement("h3");
  const stepsList = document.createElement("ol");
  const bonAppetit = document.createElement("p");

  detailScreen.className = "recipe-detail-screen";
  detailBack.removeAttribute("data-screen");
  detailBack.setAttribute("aria-label", "Back to recipes");
  detailBack.addEventListener("click", onBack);
  detailHeading.className = "recipe-detail-title";
  detailHeading.textContent = recipe.name;
  detailCost.className = "recipe-detail-cost";
  detailCost.textContent = recipe.extraCost === 0
    ? "No extra cost"
    : `Additional cost: €${recipe.extraCost}`;
  ingredientsHeading.className = "recipe-detail-section-title";
  ingredientsHeading.textContent = "Ingredients";
  ingredientsList.className = "recipe-detail-ingredients";
  recipe.displayIngredients.forEach((ingredient) => {
    const item = document.createElement("li");
    item.textContent = ingredient;
    ingredientsList.append(item);
  });
  stepsHeading.className = "recipe-detail-section-title";
  stepsHeading.textContent = "Cooking Instructions";
  stepsList.className = "recipe-detail-steps";
  recipe.steps.split("\n").forEach((step) => {
    const item = document.createElement("li");
    item.textContent = step.replace(/^\d+\.\s*/, "");
    stepsList.append(item);
  });
  bonAppetit.className = "recipe-detail-footer";
  bonAppetit.textContent = "Enjoy!";

  detailScreen.append(
    detailBack,
    detailHeading,
    detailCost,
    saveButton,
    ingredientsHeading,
    ingredientsList,
    stepsHeading,
    stepsList,
    bonAppetit,
  );
  return detailScreen;
}

function createSavedRecipesScreen() {
  const savedScreen = document.createElement("section");
  const heading = document.createElement("h2");
  const savedRecipesList = recipesDatabase.filter((recipe) =>
    savedRecipes.has(recipe.id),
  );

  savedScreen.className = "recipes-screen saved-recipes-screen";
  heading.textContent = "Saved Recipes";
  savedScreen.append(createProfileBackButton(), heading);

  if (savedRecipesList.length === 0) {
    const emptyState = document.createElement("p");
    emptyState.className = "saved-recipes-empty";
    emptyState.textContent =
      "No saved recipes yet. Tap the heart on a recipe to keep it here.";
    savedScreen.append(emptyState);
    return savedScreen;
  }

  const grid = document.createElement("div");
  grid.className = "recipe-card-grid";
  savedRecipesList.forEach((recipe) => {
    grid.append(
      createRecipeCard(
        recipe,
        () => {
          showRecipeDetails(recipe, () => {
            screenContent.replaceChildren(createSavedRecipesScreen());
            setScreenGuide("Saved Recipes");
          });
        },
        () => {
          screenContent.replaceChildren(createSavedRecipesScreen());
          setScreenGuide("Saved Recipes");
        },
      ),
    );
  });
  savedScreen.append(grid);
  return savedScreen;
}

function createPreferenceScreen({
  title,
  question: questionText,
  formName,
  inputName,
  inputType = "radio",
  saveLabel,
  selectedValue,
  selectedValues = [],
  options: preferenceOptions,
  descriptions = [],
}) {
  const preferenceScreen = document.createElement("section");
  const heading = document.createElement("h2");
  const question = document.createElement("p");
  const form = document.createElement("form");
  const options = document.createElement("fieldset");
  const legend = document.createElement("legend");
  const saveButton = document.createElement("button");

  preferenceScreen.className = "dietary-preferences-screen";
  heading.textContent = title;
  question.textContent = questionText;
  question.className = "dietary-preferences-question";
  form.className = "dietary-preferences-form";
  form.dataset.form = formName;
  options.className = "dietary-preferences-options";
  legend.textContent = inputType === "checkbox" ? "Choose any that apply" : "Choose one option";
  options.append(legend);

  for (const [index, preference] of preferenceOptions.entries()) {
    const label = document.createElement("label");
    const input = document.createElement("input");
    const text = document.createElement("span");
    const copy = document.createElement("span");

    label.className = "dietary-preference-option";
    input.type = inputType;
    input.name = inputName;
    input.value = preference;
    input.required = inputType === "radio" && index === 0;
    input.checked =
      inputType === "checkbox"
        ? selectedValues.includes(preference)
        : selectedValue === preference;
    text.textContent = preference;
    copy.className = "dietary-preference-copy";
    copy.append(text);
    if (descriptions[index]) {
      const description = document.createElement("span");
      description.className = "dietary-preference-description";
      description.textContent = descriptions[index];
      copy.append(description);
    }
    label.append(input, copy);
    options.append(label);
  }

  saveButton.className = "dietary-preferences-save";
  saveButton.type = "submit";
  saveButton.textContent = saveLabel;
  form.append(options, saveButton);
  preferenceScreen.append(
    createProfileBackButton("Profile"),
    heading,
    question,
    form,
  );
  return preferenceScreen;
}

function createPlannerSelect(name, labelText) {
  const label = document.createElement("label");
  const select = document.createElement("select");
  const placeholder = document.createElement("option");

  label.htmlFor = `planner-${name}`;
  label.textContent = labelText;
  select.id = `planner-${name}`;
  select.name = name;
  select.required = true;
  placeholder.value = "";
  placeholder.textContent = "Choose a weekday";
  placeholder.disabled = true;
  placeholder.selected = true;
  select.append(placeholder);

  for (const weekday of weekdays) {
    const option = document.createElement("option");
    option.value = weekday;
    option.textContent = weekday;
    select.append(option);
  }

  return { label, select };
}

function createCookingSettingField(setting, labelText, type, value, minimum, maximum) {
  const field = document.createElement("div");
  const label = document.createElement("label");
  const input = document.createElement("input");

  field.className = "planner-setting-field";
  label.htmlFor = `planner-setting-${setting}`;
  label.textContent = labelText;
  input.id = `planner-setting-${setting}`;
  input.name = setting;
  input.type = type;
  input.required = true;
  input.value = String(value);
  if (type === "number") {
    input.min = String(minimum);
    input.max = String(maximum);
    input.step = "1";
  }
  field.append(label, input);
  return { field, input };
}

function createTimeWheelList(unit, selectedValue, field, additionalValues = []) {
  const list = document.createElement("div");
  const values = unit === "hour"
    ? Array.from({ length: 24 }, (_, index) => index)
    : [...new Set([
      ...Array.from({ length: 12 }, (_, index) => index * 5),
      selectedValue,
      ...additionalValues,
    ])].sort((first, second) => first - second);

  list.className = "planner-wheel-list";
  list.dataset.wheelUnit = unit;
  list.setAttribute("role", "listbox");
  list.setAttribute(
    "aria-label",
    `Select ${field} ${unit === "hour" ? "hour" : "minute"}`,
  );
  list.tabIndex = 0;

  for (const value of values) {
    const option = document.createElement("div");
    option.className = "planner-wheel-option";
    option.dataset.value = String(value);
    option.setAttribute("role", "option");
    option.setAttribute("aria-selected", String(value === selectedValue));
    option.textContent = String(value).padStart(2, "0");
    list.append(option);
  }

  return list;
}

function selectPlannerWheelOption(list, selectedOption) {
  for (const [index, option] of [...list.children].entries()) {
    const distance = Math.abs(
      selectedOption.offsetTop - option.offsetTop,
    );
    option.classList.toggle("is-selected", option === selectedOption);
    option.classList.toggle(
      "is-neighbor",
      distance > 0 && distance <= option.offsetHeight,
    );
    option.setAttribute("aria-selected", String(option === selectedOption));
    if (option === selectedOption) {
      list.dataset.selectedIndex = String(index);
    }
  }
}

function scrollPlannerWheelToValue(list, value, behavior = "auto") {
  const option = [...list.children].find(
    (item) => Number(item.dataset.value) === value,
  );
  if (!option) {
    return;
  }
  selectPlannerWheelOption(list, option);
  list.scrollTo({
    top: option.offsetTop - (list.clientHeight - option.offsetHeight) / 2,
    behavior,
  });
}

function updatePlannerWheelValue(list) {
  const options = [...list.children];
  if (options.length === 0) {
    return;
  }
  const listCenter = list.getBoundingClientRect().top + list.clientHeight / 2;
  const selectedOption = options.reduce((closest, option) => {
    const optionCenter = option.getBoundingClientRect().top + option.offsetHeight / 2;
    const closestCenter =
      closest.getBoundingClientRect().top + closest.offsetHeight / 2;
    return Math.abs(optionCenter - listCenter) < Math.abs(closestCenter - listCenter)
      ? option
      : closest;
  });
  selectPlannerWheelOption(list, selectedOption);

  const picker = list.closest(".planner-time-picker");
  const form = picker?.closest("form");
  const activeField = picker?.querySelector(
    ".planner-wheel",
  )?.dataset.activeTimeField;
  const timeInput = form?.querySelector(`#planner-${activeField}`);
  if (!timeInput || !activeField) {
    return;
  }

  const formError = form.querySelector(".planner-form-error");
  if (formError) {
    formError.textContent = "";
  }

  const currentTime = timeInput.value.split(":").map(Number);
  const selectedValue = Number(selectedOption.dataset.value);
  const hours = list.dataset.wheelUnit === "hour" ? selectedValue : currentTime[0];
  const minutes = list.dataset.wheelUnit === "minute" ? selectedValue : currentTime[1];
  timeInput.value = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
  const toggle = picker.querySelector(`[data-time-edit="${activeField}"]`);
  const value = toggle?.querySelector(".planner-time-value");
  if (value) {
    value.textContent = timeInput.value;
    toggle.setAttribute(
      "aria-label",
      `${activeField === "start" ? "Starts" : "Ends"} ${timeInput.value}`,
    );
  }
}

function createPlannerTimePicker(startTime, endTime) {
  const picker = document.createElement("div");
  const controls = document.createElement("div");
  const wheel = document.createElement("div");
  const selectionIndicator = document.createElement("span");
  const hourColumn = document.createElement("div");
  const minuteColumn = document.createElement("div");
  const hourLabel = document.createElement("span");
  const minuteLabel = document.createElement("span");
  const startButton = document.createElement("button");
  const endButton = document.createElement("button");
  const [startHour, startMinute] = startTime.split(":").map(Number);
  const [, endMinute] = endTime.split(":").map(Number);
  const hourList = createTimeWheelList("hour", startHour, "start");
  const minuteList = createTimeWheelList(
    "minute",
    startMinute,
    "start",
    [endMinute],
  );

  picker.className = "planner-time-picker";
  picker.setAttribute("role", "group");
  picker.setAttribute("aria-label", "Set activity start and end times");
  controls.className = "planner-time-controls";
  wheel.className = "planner-wheel";
  wheel.dataset.activeTimeField = "start";
  selectionIndicator.className = "planner-wheel-selection";
  selectionIndicator.setAttribute("aria-hidden", "true");
  hourColumn.className = "planner-wheel-column";
  minuteColumn.className = "planner-wheel-column";
  hourLabel.className = "planner-wheel-label";
  hourLabel.textContent = "Hours";
  minuteLabel.className = "planner-wheel-label";
  minuteLabel.textContent = "Minutes";
  hourColumn.append(hourLabel, hourList);
  minuteColumn.append(minuteLabel, minuteList);
  wheel.append(hourColumn, minuteColumn, selectionIndicator);

  for (const [button, field, time] of [
    [startButton, "start", startTime],
    [endButton, "end", endTime],
  ]) {
    const label = document.createElement("span");
    const value = document.createElement("strong");
    button.type = "button";
    button.className = "planner-time-toggle";
    button.dataset.timeEdit = field;
    button.setAttribute("aria-pressed", String(field === "start"));
    label.textContent = field === "start" ? "Starts" : "Ends";
    value.className = "planner-time-value";
    value.dataset.timeValue = field;
    value.textContent = time;
    button.setAttribute("aria-label", `${label.textContent} ${time}`);
    button.append(label, value);
  }
  controls.append(startButton, endButton);
  picker.append(controls, wheel);

  requestAnimationFrame(() => {
    scrollPlannerWheelToValue(hourList, startHour);
    scrollPlannerWheelToValue(minuteList, startMinute);
  });
  return picker;
}

function getSortedStudentClasses() {
  return [...studentActivities].sort(
    (first, second) =>
      weekdays.indexOf(first.day) - weekdays.indexOf(second.day) ||
      first.startMinutes - second.startMinutes ||
      first.endMinutes - second.endMinutes,
  );
}

function timeToMinutes(time) {
  if (typeof time !== "string" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
    return NaN;
  }
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function formatMinutesAsTime(minutes) {
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(
    minutes % 60,
  ).padStart(2, "0")}`;
}

function getCookingWindowsForDay(day) {
  if (studentActivities.length === 0) {
    return [];
  }

  const earliest = timeToMinutes(cookingAvailabilitySettings.earliest);
  const latest = timeToMinutes(cookingAvailabilitySettings.latest);
  const unavailable = studentActivities
    .filter((activity) => activity.day === day)
    .map((activity) => ({
      start: Math.max(
        0,
        activity.startMinutes - cookingAvailabilitySettings.preparationBeforeClass,
      ),
      end: Math.min(
        24 * 60,
        activity.endMinutes + cookingAvailabilitySettings.travelAfterClass,
      ),
    }))
    .sort((first, second) => first.start - second.start || first.end - second.end);
  const mergedUnavailable = [];

  for (const period of unavailable) {
    const previous = mergedUnavailable.at(-1);
    if (previous && period.start <= previous.end) {
      previous.end = Math.max(previous.end, period.end);
    } else {
      mergedUnavailable.push({ ...period });
    }
  }

  const freeIntervals = [];
  let cursor = earliest;
  for (const period of mergedUnavailable) {
    const blockedStart = Math.max(period.start, earliest);
    const blockedEnd = Math.min(period.end, latest);
    if (blockedEnd <= earliest || blockedStart >= latest) {
      continue;
    }
    if (blockedStart > cursor) {
      freeIntervals.push({ start: cursor, end: blockedStart });
    }
    cursor = Math.max(cursor, blockedEnd);
  }
  if (cursor < latest) {
    freeIntervals.push({ start: cursor, end: latest });
  }

  return freeIntervals.flatMap((interval) =>
    mealCategories.flatMap((category) => {
      const start = Math.max(interval.start, category.start);
      const end = Math.min(interval.end, category.end);
      if (end <= start || end - start < cookingAvailabilitySettings.minimumWindow) {
        return [];
      }
      return [{
        ...category,
        start,
        end,
      }];
    }),
  );
}

function renderCookingAvailability(container) {
  const dailyWindows = weekdays.map((day) => ({
    day,
    windows: getCookingWindowsForDay(day),
  }));
  const hasActivities = studentActivities.length > 0;
  const emptyPrompt = document.createElement("p");
  emptyPrompt.className = "planner-availability-empty";
  emptyPrompt.hidden = hasActivities;
  emptyPrompt.textContent =
    "Add an activity to your schedule to see suggested cooking times.";

  const dayGroups = dailyWindows.map(({ day, windows }, index) => {
    const daySection = document.createElement("section");
    const header = document.createElement("div");
    const dayHeading = document.createElement("h4");
    const count = document.createElement("span");
    const cards = document.createElement("div");

    daySection.className = `planner-availability-day ${
      index % 2 === 0 ? "is-lilac" : "is-blue"
    }`;
    dayHeading.className = "planner-availability-day-name";
    dayHeading.textContent = day;
    header.className = "planner-availability-day-header";
    count.className = "planner-availability-count";
    count.textContent = `${windows.length} ${
      windows.length === 1 ? "window" : "windows"
    }`;
    cards.className = "planner-availability-cards";

    if (windows.length === 0) {
      const emptyDay = document.createElement("p");
      emptyDay.className = "planner-no-windows";
      emptyDay.textContent = "No suitable cooking window found.";
      cards.append(emptyDay);
    } else {
      for (const window of windows) {
        const card = document.createElement("article");
        const icon = document.createElement("span");
        const details = document.createElement("div");
        const category = document.createElement("h5");
        const time = document.createElement("p");
        const description = document.createElement("p");

        card.className = "planner-availability-card";
        icon.className = "planner-availability-emojis";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = `👩‍🍳 ${window.emoji}`;
        details.className = "planner-availability-details";
        category.className = "planner-availability-category";
        category.textContent = window.title;
        time.className = "planner-availability-time";
        time.textContent = `${formatMinutesAsTime(window.start)} – ${formatMinutesAsTime(
          window.end,
        )}`;
        description.className = "planner-availability-description";
        description.textContent = window.description;
        details.append(category, time, description);
        card.append(icon, details);
        cards.append(card);
      }
    }

    header.append(dayHeading, count);
    daySection.append(header, cards);
    return daySection;
  });

  container.replaceChildren(emptyPrompt, ...dayGroups);
}

function updateCookingAvailabilitySettings() {
  const form = screenContent.querySelector('[data-form="planner-settings"]');
  const status = form?.querySelector(".planner-settings-status");
  if (!form || !status) {
    return;
  }

  const inputs = {
    earliest: form.querySelector("#planner-setting-earliest"),
    latest: form.querySelector("#planner-setting-latest"),
    travelAfterClass: form.querySelector("#planner-setting-travelAfterClass"),
    preparationBeforeClass: form.querySelector(
      "#planner-setting-preparationBeforeClass",
    ),
    minimumWindow: form.querySelector("#planner-setting-minimumWindow"),
  };
  const invalidInput = Object.values(inputs).find((input) => !input.validity.valid);
  if (invalidInput) {
    status.textContent = "Enter valid times and whole-minute values for all settings.";
    status.classList.add("is-error");
    return;
  }

  if (timeToMinutes(inputs.earliest.value) >= timeToMinutes(inputs.latest.value)) {
    status.textContent = "Latest cooking time must be later than earliest cooking time.";
    status.classList.add("is-error");
    return;
  }

  Object.assign(cookingAvailabilitySettings, {
    earliest: inputs.earliest.value,
    latest: inputs.latest.value,
    travelAfterClass: Number(inputs.travelAfterClass.value),
    preparationBeforeClass: Number(inputs.preparationBeforeClass.value),
    minimumWindow: Number(inputs.minimumWindow.value),
  });
  status.textContent = "";
  status.classList.remove("is-error");
  renderCookingAvailability(
    screenContent.querySelector("#planner-availability-results"),
  );
}

function renderStudentSchedule(schedule, count) {
  const sortedClasses = getSortedStudentClasses();
  count.textContent = `${studentActivities.length} ${
    studentActivities.length === 1 ? "activity" : "activities"
  }`;

  if (sortedClasses.length === 0) {
    const emptyState = document.createElement("p");
    emptyState.className = "planner-empty-state";
    emptyState.textContent =
      "Your weekly schedule is empty. Add your first class or activity.";
    schedule.append(emptyState);
    return;
  }

  for (const weekday of weekdays) {
    const dayActivities = sortedClasses.filter((activity) => activity.day === weekday);
    if (dayActivities.length === 0) {
      continue;
    }

    const dayGroup = document.createElement("section");
    const heading = document.createElement("h3");
    const list = document.createElement("div");
    dayGroup.className = "planner-day-group";
    heading.className = "planner-day-heading";
    heading.textContent = weekday;
    list.className = "planner-class-list";

    for (const studentClass of dayActivities) {
      const card = document.createElement("article");
      const details = document.createElement("div");
      const course = document.createElement("h4");
      const time = document.createElement("p");
      const actions = document.createElement("div");
      const editButton = document.createElement("button");
      const deleteButton = document.createElement("button");

      card.className = "planner-class-card";
      details.className = "planner-class-details";
      course.className = "planner-course-name";
      const activityType =
        studentClass.activityType === "other" ? "Other activity" : "Class";
      course.textContent = `${activityType} · ${studentClass.course}`;
      time.className = "planner-class-time";
      time.textContent = `${formatMinutesAsTime(
        studentClass.startMinutes,
      )} – ${formatMinutesAsTime(studentClass.endMinutes)}`;
      actions.className = "planner-class-actions";
      editButton.type = "button";
      editButton.className = "planner-action";
      editButton.dataset.activityAction = "edit";
      editButton.dataset.activityId = String(studentClass.id);
      editButton.textContent = "Edit";
      editButton.setAttribute("aria-label", `Edit ${studentClass.course}`);
      deleteButton.type = "button";
      deleteButton.className = "planner-action planner-delete-action";
      deleteButton.dataset.activityAction = "delete";
      deleteButton.dataset.activityId = String(studentClass.id);
      deleteButton.textContent = "Delete";
      deleteButton.setAttribute("aria-label", `Delete ${studentClass.course}`);
      details.append(course, time);
      actions.append(editButton, deleteButton);
      card.append(details, actions);
      list.append(card);
    }

    dayGroup.append(heading, list);
    schedule.append(dayGroup);
  }
}

function createStudentPlannerScreen() {
  const plannerScreen = document.createElement("section");
  const heading = document.createElement("h2");
  const intro = document.createElement("p");
  const activityBeingEdited = studentActivities.find(
    (activity) => activity.id === editingActivityId,
  );
  const manualSection = document.createElement("section");
  const manualHeading = document.createElement("h3");
  const manualForm = document.createElement("form");
  const activityTypeLabel = document.createElement("label");
  const activityTypeSelect = document.createElement("select");
  const activityNameLabel = document.createElement("label");
  const activityNameInput = document.createElement("input");
  const startTimeInput = document.createElement("input");
  const endTimeInput = document.createElement("input");
  const timePickerLabel = document.createElement("span");
  const timePicker = createPlannerTimePicker(
    activityBeingEdited
      ? formatMinutesAsTime(activityBeingEdited.startMinutes)
      : "09:00",
    activityBeingEdited
      ? formatMinutesAsTime(activityBeingEdited.endMinutes)
      : "10:00",
  );
  const formError = document.createElement("p");
  const settingsSection = document.createElement("section");
  const settingsHeading = document.createElement("h3");
  const advancedSettings = document.createElement("details");
  const advancedSettingsHeading = document.createElement("summary");
  const settingsForm = document.createElement("form");
  const settingsGrid = document.createElement("div");
  const settingsStatus = document.createElement("p");
  const earliestSetting = createCookingSettingField(
    "earliest",
    "Earliest cooking time",
    "time",
    cookingAvailabilitySettings.earliest,
  );
  const latestSetting = createCookingSettingField(
    "latest",
    "Latest cooking time",
    "time",
    cookingAvailabilitySettings.latest,
  );
  const travelSetting = createCookingSettingField(
    "travelAfterClass",
    "Travel after activities (minutes)",
    "number",
    cookingAvailabilitySettings.travelAfterClass,
    0,
    1440,
  );
  const preparationSetting = createCookingSettingField(
    "preparationBeforeClass",
    "Preparation before activities (minutes)",
    "number",
    cookingAvailabilitySettings.preparationBeforeClass,
    0,
    1440,
  );
  const minimumSetting = createCookingSettingField(
    "minimumWindow",
    "Minimum cooking window (minutes)",
    "number",
    cookingAvailabilitySettings.minimumWindow,
    1,
    1440,
  );
  const availabilitySection = document.createElement("section");
  const availabilityHeading = document.createElement("h3");
  const availabilitySubtitle = document.createElement("p");
  const availabilityDisclaimer = document.createElement("p");
  const availabilityResults = document.createElement("div");
  const { label: dayLabel, select: daySelect } = createPlannerSelect("day", "Weekday");
  const formActions = document.createElement("div");
  const submitButton = document.createElement("button");
  const cancelButton = document.createElement("button");
  const scheduleSection = document.createElement("section");
  const scheduleHeader = document.createElement("div");
  const scheduleHeading = document.createElement("h3");
  const classCount = document.createElement("span");
  const schedule = document.createElement("div");

  plannerScreen.className = "planner-screen";
  plannerScreen.append(createProfileBackButton());
  heading.className = "planner-title";
  heading.textContent = "Smart Student Planner";
  intro.className = "planner-intro";
  intro.textContent = "Plan your classes, commitments, and time to cook.";
  manualSection.className = "planner-panel";
  manualHeading.textContent = "Add to My Schedule";
  manualForm.className = "planner-form";
  manualForm.dataset.form = "planner-activity";
  activityTypeLabel.htmlFor = "planner-activity-type";
  activityTypeLabel.textContent = "Activity type";
  activityTypeSelect.id = "planner-activity-type";
  activityTypeSelect.name = "activityType";
  for (const [value, label] of [["class", "Class"], ["other", "Other Activity"]]) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    activityTypeSelect.append(option);
  }
  activityNameLabel.htmlFor = "planner-course";
  activityNameLabel.textContent = "Activity name";
  activityNameInput.id = "planner-course";
  activityNameInput.name = "course";
  activityNameInput.type = "text";
  activityNameInput.maxLength = 100;
  activityNameInput.placeholder = "e.g. Biology lecture, work, gym";
  activityNameInput.required = true;
  startTimeInput.type = "hidden";
  startTimeInput.id = "planner-start";
  startTimeInput.name = "start";
  startTimeInput.value = "09:00";
  endTimeInput.type = "hidden";
  endTimeInput.id = "planner-end";
  endTimeInput.name = "end";
  endTimeInput.value = "10:00";
  timePickerLabel.className = "planner-time-picker-label";
  timePickerLabel.id = "planner-time-label";
  timePickerLabel.textContent = "Activity time (24-hour)";
  timePicker.setAttribute("aria-labelledby", "planner-time-label");
  formError.className = "planner-form-error";
  formError.setAttribute("role", "status");
  formError.setAttribute("aria-live", "polite");
  formActions.className = "planner-form-actions";
  submitButton.className = "planner-submit";
  submitButton.type = "submit";
  submitButton.textContent = editingActivityId ? "Save Changes" : "Add to Schedule";
  cancelButton.className = "planner-cancel";
  cancelButton.type = "button";
  cancelButton.dataset.activityAction = "cancel-edit";
  cancelButton.textContent = "Cancel";
  cancelButton.hidden = editingActivityId === null;
  formActions.append(submitButton, cancelButton);
  manualForm.append(
    dayLabel,
    daySelect,
    activityTypeLabel,
    activityTypeSelect,
    activityNameLabel,
    activityNameInput,
    timePickerLabel,
    startTimeInput,
    endTimeInput,
    timePicker,
    formError,
    formActions,
  );
  manualSection.append(manualHeading, manualForm);

  settingsSection.className = "planner-panel planner-settings-panel";
  settingsHeading.textContent = "Cooking Availability";
  advancedSettings.className = "planner-advanced-settings";
  advancedSettingsHeading.textContent = "Advanced Settings";
  settingsForm.className = "planner-settings-form";
  settingsForm.dataset.form = "planner-settings";
  settingsGrid.className = "planner-settings-grid";
  settingsGrid.append(
    earliestSetting.field,
    latestSetting.field,
    travelSetting.field,
    preparationSetting.field,
    minimumSetting.field,
  );
  settingsStatus.className = "planner-settings-status";
  settingsStatus.setAttribute("aria-live", "polite");
  settingsForm.append(settingsGrid, settingsStatus);
  advancedSettings.append(advancedSettingsHeading, settingsForm);
  settingsSection.append(settingsHeading, advancedSettings);

  scheduleSection.className = "planner-panel planner-schedule-panel";
  scheduleHeader.className = "planner-schedule-header";
  scheduleHeading.textContent = "Weekly Schedule";
  classCount.className = "planner-class-count";
  scheduleHeader.append(scheduleHeading, classCount);
  schedule.className = "planner-schedule";
  renderStudentSchedule(schedule, classCount);
  scheduleSection.append(scheduleHeader, schedule);
  availabilitySection.className = "planner-availability-section";
  availabilityHeading.className = "planner-availability-title";
  availabilityHeading.textContent = "Your Cooking Availability";
  availabilitySubtitle.className = "planner-availability-subtitle";
  availabilitySubtitle.textContent =
    "Suggested windows around your classes and other activities.";
  availabilityDisclaimer.className = "planner-availability-disclaimer";
  availabilityDisclaimer.textContent =
    "Travel and preparation time are included; check your plans before you cook.";
  availabilityResults.className = "planner-availability-results";
  availabilityResults.id = "planner-availability-results";
  renderCookingAvailability(availabilityResults);
  availabilitySection.append(
    availabilityHeading,
    availabilitySubtitle,
    availabilityDisclaimer,
    availabilityResults,
  );
  plannerScreen.append(
    heading,
    intro,
    manualSection,
    settingsSection,
    scheduleSection,
    availabilitySection,
  );

  if (activityBeingEdited) {
    daySelect.value = activityBeingEdited.day;
    activityTypeSelect.value = activityBeingEdited.activityType;
    activityNameInput.value = activityBeingEdited.course;
    startTimeInput.value = formatMinutesAsTime(activityBeingEdited.startMinutes);
    endTimeInput.value = formatMinutesAsTime(activityBeingEdited.endMinutes);
  }

  return plannerScreen;
}

function validateStudentClass(day, start, end, course, activityType = "class") {
  const normalizedDay = typeof day === "string"
    ? weekdays.find(
      (weekday) => weekday.toLocaleLowerCase() === day.toLocaleLowerCase(),
    )
    : null;
  const startMinutes = timeToMinutes(start);
  const endMinutes = timeToMinutes(end);

  if (!normalizedDay) {
    return { error: `Invalid weekday "${day}". Use Monday through Sunday.` };
  }
  if (!Number.isInteger(startMinutes) || !Number.isInteger(endMinutes)) {
    return { error: "Times must use the 24-hour HH:MM format." };
  }
  if (endMinutes <= startMinutes) {
    return { error: "End time must be later than start time." };
  }
  if (!course) {
    return { error: "Activity name cannot be empty." };
  }
  if (activityType !== "class" && activityType !== "other") {
    return { error: "Choose Class or Other Activity." };
  }
  return {
    studentClass: {
      day: normalizedDay,
      startMinutes,
      endMinutes,
      activityType,
      course,
    },
  };
}

// This fixed example rate is for the mockup only; it is not live pricing or a forecast.
const ESTIMATED_GROCERY_COST_PER_MEAL = 3;

function calculateWeeklyBudgetEstimate(budget, meals) {
  const estimatedCost = meals * ESTIMATED_GROCERY_COST_PER_MEAL;
  const amountOverBudget = Math.max(0, estimatedCost - budget);

  return {
    estimatedCost,
    amountOverBudget,
    moneyLeft: Math.max(0, budget - estimatedCost),
    progressPercent: Math.min(100, (estimatedCost / budget) * 100),
    withinBudget: amountOverBudget === 0,
  };
}

function createWeeklyBudgetPredictorScreen() {
  const screen = document.createElement("section");
  const heading = document.createElement("h2");
  const subtitle = document.createElement("p");
  const budgetPanel = document.createElement("section");
  const budgetHeading = document.createElement("h3");
  const budgetLabel = document.createElement("label");
  const budgetLabelText = document.createElement("span");
  const budgetValue = document.createElement("output");
  const budgetRange = document.createElement("input");
  const budgetRangeScale = document.createElement("div");
  const minimumBudget = document.createElement("span");
  const maximumBudget = document.createElement("span");
  const budgetHelp = document.createElement("p");
  const mealsPanel = document.createElement("section");
  const mealsHeading = document.createElement("h3");
  const mealSummary = document.createElement("p");
  const mealStepper = document.createElement("div");
  const decreaseMeals = document.createElement("button");
  const mealCount = document.createElement("output");
  const increaseMeals = document.createElement("button");
  const resultsPanel = document.createElement("section");
  const resultsHeading = document.createElement("h3");
  const resultsList = document.createElement("dl");
  const budgetResult = document.createElement("dd");
  const groceryCostResult = document.createElement("dd");
  let remainingLabel;
  const remainingResult = document.createElement("dd");
  const costAssumption = document.createElement("p");
  const statusPanel = document.createElement("section");
  const statusHeading = document.createElement("h3");
  const progressSummary = document.createElement("div");
  const progressTitle = document.createElement("span");
  const progressValue = document.createElement("span");
  const progressBar = document.createElement("div");
  const progressFill = document.createElement("span");
  const statusMessage = document.createElement("p");
  const disclaimer = document.createElement("p");

  screen.className = "weekly-budget-predictor-screen";
  screen.setAttribute("aria-labelledby", "weekly-budget-title");
  heading.id = "weekly-budget-title";
  heading.textContent = "Weekly Budget Predictor";
  subtitle.className = "weekly-budget-subtitle";
  subtitle.textContent = "Plan your meals. Estimate your weekly spending.";

  budgetPanel.className = "budget-predictor-panel";
  budgetPanel.setAttribute("aria-labelledby", "weekly-budget-heading");
  budgetHeading.id = "weekly-budget-heading";
  budgetHeading.textContent = "Weekly Food Budget";
  budgetLabel.className = "weekly-budget-label";
  budgetLabel.htmlFor = "weekly-food-budget";
  budgetLabelText.textContent = "Your weekly food budget";
  budgetValue.id = "weekly-budget-value";
  budgetRange.id = "weekly-food-budget";
  budgetRange.type = "range";
  budgetRange.min = "10";
  budgetRange.max = "100";
  budgetRange.step = "5";
  budgetRange.value = String(weeklyFoodBudget);
  budgetRange.setAttribute("aria-describedby", "weekly-budget-help");
  budgetRangeScale.className = "weekly-budget-range-scale";
  minimumBudget.textContent = "€10";
  maximumBudget.textContent = "€100";
  budgetHelp.id = "weekly-budget-help";
  budgetHelp.className = "budget-control-help";
  budgetHelp.textContent = "Choose an amount from €10 to €100.";
  budgetLabel.append(budgetLabelText, budgetValue);
  budgetRangeScale.append(minimumBudget, maximumBudget);
  budgetPanel.append(
    budgetHeading,
    budgetLabel,
    budgetRange,
    budgetRangeScale,
    budgetHelp,
  );

  mealsPanel.className = "budget-predictor-panel";
  mealsPanel.setAttribute("aria-labelledby", "weekly-meals-heading");
  mealsHeading.id = "weekly-meals-heading";
  mealsHeading.textContent = "Weekly Meal Plan";
  mealSummary.className = "weekly-meal-summary";
  mealSummary.textContent = "Meals planned this week";
  mealStepper.className = "weekly-meal-stepper";
  decreaseMeals.className = "weekly-meal-step";
  decreaseMeals.type = "button";
  decreaseMeals.setAttribute("aria-label", "Decrease planned meals");
  decreaseMeals.textContent = "−";
  mealCount.id = "weekly-meal-count";
  mealCount.className = "weekly-meal-count";
  mealCount.setAttribute("aria-live", "polite");
  increaseMeals.className = "weekly-meal-step";
  increaseMeals.type = "button";
  increaseMeals.setAttribute("aria-label", "Increase planned meals");
  increaseMeals.textContent = "+";
  mealStepper.append(decreaseMeals, mealCount, increaseMeals);
  mealsPanel.append(mealsHeading, mealSummary, mealStepper);

  resultsPanel.className = "budget-predictor-panel budget-results-panel";
  resultsPanel.setAttribute("aria-labelledby", "weekly-results-heading");
  resultsHeading.id = "weekly-results-heading";
  resultsHeading.textContent = "Estimated Spending";
  resultsList.className = "weekly-budget-results";

  const appendResult = (labelText, resultElement, resultId) => {
    const label = document.createElement("dt");
    label.textContent = labelText;
    resultElement.id = resultId;
    resultsList.append(label, resultElement);
    return label;
  };

  appendResult("Weekly Budget", budgetResult, "weekly-budget-result");
  appendResult("Estimated Grocery Cost", groceryCostResult, "weekly-cost-result");
  remainingLabel = appendResult(
    "Estimated Money Left",
    remainingResult,
    "weekly-remaining-result",
  );
  remainingLabel.id = "weekly-remaining-label";
  costAssumption.className = "budget-cost-assumption";
  costAssumption.textContent =
    "Estimated using a fixed example grocery cost of €3 per meal.";
  resultsPanel.append(resultsHeading, resultsList, costAssumption);

  statusPanel.className = "budget-predictor-panel weekly-budget-status";
  statusPanel.setAttribute("aria-labelledby", "weekly-status-heading");
  statusHeading.id = "weekly-status-heading";
  statusHeading.textContent = "Budget Status";
  progressSummary.className = "weekly-budget-progress-summary";
  progressTitle.textContent = "Estimated grocery spending";
  progressValue.id = "weekly-progress-value";
  progressBar.className = "weekly-budget-progress";
  progressBar.setAttribute("role", "progressbar");
  progressBar.setAttribute("aria-label", "Estimated spending relative to weekly budget");
  progressBar.setAttribute("aria-valuemin", "0");
  progressBar.setAttribute("aria-valuemax", "100");
  progressFill.className = "weekly-budget-progress-fill";
  progressFill.id = "weekly-budget-progress-fill";
  progressBar.append(progressFill);
  statusMessage.className = "weekly-budget-status-message";
  statusMessage.id = "weekly-budget-status-message";
  statusMessage.setAttribute("aria-live", "polite");
  progressSummary.append(progressTitle, progressValue);
  statusPanel.append(statusHeading, progressSummary, progressBar, statusMessage);

  disclaimer.className = "weekly-budget-disclaimer";
  disclaimer.textContent =
    "Illustrative estimate — not actual spending or a trained prediction.";
  screen.append(
    createProfileBackButton(),
    heading,
    subtitle,
    budgetPanel,
    mealsPanel,
    resultsPanel,
    statusPanel,
    disclaimer,
  );

  const updateEstimate = () => {
    const estimate = calculateWeeklyBudgetEstimate(weeklyFoodBudget, weeklyMeals);
    const amount = (value) => `€${value}`;

    budgetValue.textContent = amount(weeklyFoodBudget);
    mealCount.textContent = `${weeklyMeals} ${weeklyMeals === 1 ? "meal" : "meals"}`;
    decreaseMeals.disabled = weeklyMeals <= 1;
    increaseMeals.disabled = weeklyMeals >= 21;
    budgetResult.textContent = amount(weeklyFoodBudget);
    groceryCostResult.textContent = amount(estimate.estimatedCost);
    remainingLabel.textContent = estimate.withinBudget
      ? "Estimated Money Left"
      : "Amount Over Budget";
    remainingResult.textContent = amount(
      estimate.withinBudget ? estimate.moneyLeft : estimate.amountOverBudget,
    );
    resultsPanel.classList.toggle("is-over-budget", !estimate.withinBudget);
    progressValue.textContent =
      `${amount(estimate.estimatedCost)} of ${amount(weeklyFoodBudget)}`;
    progressBar.setAttribute(
      "aria-valuenow",
      String(Math.round(estimate.progressPercent)),
    );
    progressBar.setAttribute(
      "aria-valuetext",
      `${amount(estimate.estimatedCost)} estimated spending from ${amount(weeklyFoodBudget)} budget`,
    );
    progressFill.style.width = `${estimate.progressPercent}%`;
    statusPanel.classList.toggle("is-over-budget", !estimate.withinBudget);
    statusMessage.textContent = estimate.withinBudget
      ? "Great! Your estimated meal costs fit your weekly budget."
      : "Your estimated meal costs exceed your budget. Try adjusting your meal plan.";
  };

  budgetRange.addEventListener("input", () => {
    weeklyFoodBudget = Number(budgetRange.value);
    updateEstimate();
  });
  decreaseMeals.addEventListener("click", () => {
    weeklyMeals = Math.max(1, weeklyMeals - 1);
    updateEstimate();
  });
  increaseMeals.addEventListener("click", () => {
    weeklyMeals = Math.min(21, weeklyMeals + 1);
    updateEstimate();
  });
  updateEstimate();
  return screen;
}

function createOnboardingChoiceGroup({
  legendText,
  inputName,
  inputType = "radio",
  options,
  selectedValue,
  selectedValues = [],
  descriptions = [],
}) {
  const fieldset = document.createElement("fieldset");
  const legend = document.createElement("legend");

  fieldset.className = "onboarding-options";
  legend.textContent = legendText;
  fieldset.append(legend);

  for (const [index, option] of options.entries()) {
    const label = document.createElement("label");
    const input = document.createElement("input");
    const copy = document.createElement("span");
    const title = document.createElement("span");

    label.className = "dietary-preference-option onboarding-option";
    input.type = inputType;
    input.name = inputName;
    input.value = option;
    input.checked =
      inputType === "checkbox"
        ? selectedValues.includes(option)
        : selectedValue === option;
    title.textContent = option;
    copy.className = "dietary-preference-copy";
    copy.append(title);
    if (descriptions[index]) {
      const description = document.createElement("span");
      description.className = "dietary-preference-description";
      description.textContent = descriptions[index];
      copy.append(description);
    }
    label.append(input, copy);
    fieldset.append(label);
  }

  return fieldset;
}

function createOnboardingScreen() {
  const screen = document.createElement("section");
  screen.className = "onboarding-screen";
  return screen;
}

function renderOnboardingWelcome() {
  const screen = createOnboardingScreen();
  const card = document.createElement("div");
  const eyebrow = document.createElement("p");
  const heading = document.createElement("h2");
  const subtitle = document.createElement("p");
  const actions = document.createElement("div");
  const startButton = document.createElement("button");
  const skipButton = document.createElement("button");

  card.className = "onboarding-card onboarding-welcome";
  screen.setAttribute("aria-labelledby", "onboarding-title");
  eyebrow.className = "onboarding-eyebrow";
  eyebrow.textContent = "A LITTLE ABOUT YOU";
  heading.id = "onboarding-title";
  heading.textContent = "Welcome to FridgeSOS!";
  subtitle.className = "onboarding-subtitle";
  subtitle.textContent = "Let's personalize your cooking experience.";
  actions.className = "onboarding-actions onboarding-welcome-actions";
  startButton.className = "onboarding-button onboarding-button-primary";
  startButton.type = "button";
  startButton.dataset.onboardingAction = "start";
  startButton.textContent = "Set Up My Profile";
  skipButton.className = "onboarding-button onboarding-button-secondary";
  skipButton.type = "button";
  skipButton.dataset.onboardingAction = "skip";
  skipButton.textContent = "Skip for Now";
  actions.append(startButton, skipButton);
  card.append(eyebrow, heading, subtitle, actions);
  screen.append(card);
  screenContent.classList.remove(
    "is-fridge-screen",
    "is-profile-screen",
    "is-dietary-screen",
    "is-planner-screen",
  );
  screenContent.classList.add("is-onboarding-screen");
  screenContent.replaceChildren(screen);
  screenContent.scrollTop = 0;
  startButton.focus({ preventScroll: true });
}

function renderOnboardingStep() {
  const screen = createOnboardingScreen();
  const card = document.createElement("div");
  const progress = document.createElement("div");
  const progressLabel = document.createElement("span");
  const progressBar = document.createElement("div");
  const progressFill = document.createElement("span");
  const heading = document.createElement("h2");
  const question = document.createElement("p");
  const form = document.createElement("form");
  const groups = document.createElement("div");
  const actions = document.createElement("div");
  const backButton = document.createElement("button");
  const skipButton = document.createElement("button");
  const continueButton = document.createElement("button");
  const step = onboardingStep + 1;

  card.className = "onboarding-card onboarding-step-card";
  screen.setAttribute("aria-labelledby", "onboarding-step-title");
  progress.className = "onboarding-progress";
  progressLabel.className = "onboarding-progress-label";
  progressLabel.textContent = `STEP ${step} OF 4`;
  progressBar.className = "onboarding-progress-track";
  progressBar.setAttribute("role", "progressbar");
  progressBar.setAttribute("aria-label", "Profile setup progress");
  progressBar.setAttribute("aria-valuemin", "1");
  progressBar.setAttribute("aria-valuemax", "4");
  progressBar.setAttribute("aria-valuenow", String(step));
  progressBar.setAttribute("aria-valuetext", `Step ${step} of 4`);
  progressFill.className = "onboarding-progress-fill";
  progressFill.style.width = `${(step / 4) * 100}%`;
  progressBar.append(progressFill);
  progress.append(progressLabel, progressBar);
  heading.id = "onboarding-step-title";
  question.className = "onboarding-question";
  form.className = "onboarding-form";
  form.addEventListener("submit", (event) => event.preventDefault());
  groups.className = "onboarding-groups";

  if (onboardingStep === 0) {
    heading.textContent = "Dietary Preferences";
    question.textContent = "What type of diet do you follow?";
    groups.append(
      createOnboardingChoiceGroup({
        legendText: "Choose one option",
        inputName: "dietaryPreference",
        options: dietaryPreferenceOptions,
        selectedValue: dietaryPreference,
      }),
    );
  } else if (onboardingStep === 1) {
    heading.textContent = "Food Allergies";
    question.textContent = "Select any ingredients you're allergic to.";
    groups.append(
      createOnboardingChoiceGroup({
        legendText: "Choose any that apply",
        inputName: "foodAllergies",
        inputType: "checkbox",
        options: ["None", ...foodAllergyOptions],
        selectedValues:
          foodAllergies.length === 0 &&
          customFoodAllergies.length === 0
            ? ["None"]
            : foodAllergies,
      }),
    );
  } else if (onboardingStep === 2) {
    heading.textContent = "Disliked Ingredients";
    question.textContent = "Which ingredients would you rather avoid?";
    groups.append(
      createOnboardingChoiceGroup({
        legendText: "Choose any that apply",
        inputName: "dislikedIngredients",
        inputType: "checkbox",
        options: dislikedIngredientOptions,
        selectedValues: dislikedIngredients,
      }),
    );
  } else {
    heading.textContent = "Cooking Preferences";
    question.textContent = "Choose what best fits your cooking routine.";
    groups.append(
      createOnboardingChoiceGroup({
        legendText: "Cooking Skill Level",
        inputName: "cookingSkill",
        options: cookingSkillOptions,
        selectedValue: cookingSkillLevel,
        descriptions: cookingSkillDescriptions,
      }),
      createOnboardingChoiceGroup({
        legendText: "Preferred Cooking Time",
        inputName: "cookingTime",
        options: cookingTimeOptions,
        selectedValue: preferredCookingTime,
      }),
    );
  }

  form.append(groups);
  actions.className = "onboarding-actions onboarding-step-actions";
  backButton.className = "onboarding-button onboarding-button-secondary";
  backButton.type = "button";
  backButton.dataset.onboardingAction = "back";
  backButton.textContent = "Back";
  skipButton.className = "onboarding-button onboarding-button-skip";
  skipButton.type = "button";
  skipButton.dataset.onboardingAction = "skip-step";
  skipButton.textContent = "Skip this step";
  continueButton.className = "onboarding-button onboarding-button-primary";
  continueButton.type = "button";
  continueButton.dataset.onboardingAction =
    onboardingStep === 3 ? "finish" : "continue";
  continueButton.textContent = onboardingStep === 3 ? "Finish Setup" : "Continue";
  actions.append(backButton, skipButton, continueButton);
  card.append(progress, heading, question, form, actions);
  screen.append(card);
  screenContent.classList.remove(
    "is-fridge-screen",
    "is-profile-screen",
    "is-dietary-screen",
    "is-planner-screen",
  );
  screenContent.classList.add("is-onboarding-screen");
  screenContent.replaceChildren(screen);
  screenContent.scrollTop = 0;
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
}

function saveOnboardingStep() {
  if (onboardingStep === 0) {
    const selected = screenContent.querySelector(
      'input[name="dietaryPreference"]:checked',
    );
    dietaryPreference = selected ? selected.value : null;
  } else if (onboardingStep === 1) {
    const selectedAllergies = Array.from(
      screenContent.querySelectorAll('input[name="foodAllergies"]:checked'),
      (input) => input.value,
    );
    foodAllergies = selectedAllergies.includes("None")
      ? []
      : selectedAllergies;
  } else if (onboardingStep === 2) {
    dislikedIngredients = Array.from(
      screenContent.querySelectorAll(
        'input[name="dislikedIngredients"]:checked',
      ),
      (input) => input.value,
    );
  } else {
    const selectedSkill = screenContent.querySelector(
      'input[name="cookingSkill"]:checked',
    );
    const selectedCookingTime = screenContent.querySelector(
      'input[name="cookingTime"]:checked',
    );
    if (selectedSkill) {
      cookingSkillLevel = selectedSkill.value;
    }
    if (selectedCookingTime) {
      preferredCookingTime = selectedCookingTime.value;
    }
  }
}

function finishOnboarding() {
  saveOnboardingStep();
  const screen = createOnboardingScreen();
  const card = document.createElement("div");
  const heading = document.createElement("h2");
  const message = document.createElement("p");

  card.className = "onboarding-card onboarding-success";
  screen.setAttribute("aria-labelledby", "onboarding-success-title");
  card.setAttribute("role", "status");
  heading.id = "onboarding-success-title";
  heading.textContent = "You're all set!";
  message.textContent = "Your preferences are ready to personalize your recipes.";
  card.append(heading, message);
  screen.append(card);
  screenContent.replaceChildren(screen);
  screenContent.scrollTop = 0;
  window.setTimeout(() => {
    if (screenContent.querySelector(".onboarding-success")) {
      showScreen("Home");
    }
  }, 900);
}

function renderScreen(screenName) {
  screenContent.classList.remove("is-onboarding-screen");
  if (screenName !== "Smart Student Planner") {
    editingActivityId = null;
  }

  if (screenName === "Home") {
    screenContent.classList.remove(
      "is-fridge-screen",
      "is-profile-screen",
      "is-dietary-screen",
      "is-planner-screen",
    );
    screenContent.replaceChildren(
      ...homeScreenContent.map((element) => element.cloneNode(true)),
    );
    updateFridgeCount();
    renderUseFirst();
    return;
  }

  if (screenName === "My Fridge") {
    screenContent.classList.remove(
      "is-profile-screen",
      "is-dietary-screen",
      "is-planner-screen",
    );
    screenContent.classList.add("is-fridge-screen");
    const fridgeScreen = document.createElement("section");
    const backButton = document.createElement("button");
    const backIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const backPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    const heading = document.createElement("h2");
    const count = document.createElement("p");
    const addFoodButton = document.createElement("button");
    const ingredientGrid = document.createElement("div");

    fridgeScreen.className = "fridge-screen";
    backButton.className = "screen-back-button";
    backButton.type = "button";
    backButton.dataset.screen = "Home";
    backButton.setAttribute("aria-label", "Back to Home");
    backIcon.setAttribute("viewBox", "0 0 24 24");
    backIcon.setAttribute("aria-hidden", "true");
    backPath.setAttribute("d", "m15 18-6-6 6-6M9 12h11");
    backIcon.append(backPath);
    backButton.append(backIcon);
    heading.textContent = screenName;
    count.className = "fridge-ingredient-count";
    addFoodButton.className = "add-food-button";
    addFoodButton.type = "button";
    addFoodButton.textContent = "+ Add Food";
    ingredientGrid.className = "fridge-ingredient-grid";
    renderFridgeIngredients(ingredientGrid, count);
    fridgeScreen.append(backButton, heading, count, addFoodButton, ingredientGrid);
    screenContent.replaceChildren(fridgeScreen);
    return;
  }

  if (screenName === "Smart Student Planner") {
    screenContent.classList.remove(
      "is-fridge-screen",
      "is-profile-screen",
      "is-dietary-screen",
    );
    screenContent.classList.add("is-planner-screen");
    screenContent.replaceChildren(createStudentPlannerScreen());
    return;
  }

  if (screenName === "Weekly Budget Predictor") {
    screenContent.classList.remove(
      "is-fridge-screen",
      "is-profile-screen",
      "is-dietary-screen",
      "is-planner-screen",
    );
    screenContent.replaceChildren(createWeeklyBudgetPredictorScreen());
    return;
  }

  if (screenName === "Profile") {
    screenContent.classList.remove(
      "is-fridge-screen",
      "is-dietary-screen",
      "is-planner-screen",
    );
    screenContent.classList.add("is-profile-screen");
    screenContent.replaceChildren(createProfileScreen());
    return;
  }

  if (screenName === "Edit Profile") {
    screenContent.classList.remove("is-fridge-screen", "is-planner-screen");
    screenContent.classList.add("is-profile-screen", "is-dietary-screen");
    screenContent.replaceChildren(createEditProfileScreen());
    return;
  }

  if (screenName === "Dietary Preferences") {
    screenContent.classList.remove("is-fridge-screen", "is-planner-screen");
    screenContent.classList.add("is-profile-screen", "is-dietary-screen");
    screenContent.replaceChildren(createDietaryPreferencesScreen());
    return;
  }

  if (screenName === "Preferred Cooking Time") {
    screenContent.classList.remove("is-fridge-screen", "is-planner-screen");
    screenContent.classList.add("is-profile-screen", "is-dietary-screen");
    screenContent.replaceChildren(createCookingTimeScreen());
    return;
  }

  if (screenName === "Food Allergies") {
    screenContent.classList.remove("is-fridge-screen", "is-planner-screen");
    screenContent.classList.add("is-profile-screen", "is-dietary-screen");
    screenContent.replaceChildren(createFoodAllergiesScreen());
    return;
  }

  if (screenName === "Disliked Ingredients") {
    screenContent.classList.remove("is-fridge-screen", "is-planner-screen");
    screenContent.classList.add("is-profile-screen", "is-dietary-screen");
    screenContent.replaceChildren(createDislikedIngredientsScreen());
    return;
  }

  if (screenName === "Cooking Skill Level") {
    screenContent.classList.remove("is-fridge-screen", "is-planner-screen");
    screenContent.classList.add("is-profile-screen", "is-dietary-screen");
    screenContent.replaceChildren(createCookingSkillScreen());
    return;
  }

  if (screenName === "Find Recipes") {
    screenContent.classList.remove(
      "is-fridge-screen",
      "is-profile-screen",
      "is-dietary-screen",
      "is-planner-screen",
    );
    screenContent.replaceChildren(createRecipesScreen());
    return;
  }

  if (screenName === "Saved Recipes") {
    screenContent.classList.remove(
      "is-fridge-screen",
      "is-profile-screen",
      "is-dietary-screen",
      "is-planner-screen",
    );
    screenContent.replaceChildren(createSavedRecipesScreen());
    return;
  }

  screenContent.classList.remove(
    "is-fridge-screen",
    "is-profile-screen",
    "is-dietary-screen",
    "is-planner-screen",
  );
  const heading = document.createElement("h2");
  const placeholder = document.createElement("p");
  heading.textContent = screenName;
  placeholder.textContent = "Coming Soon";
  screenContent.replaceChildren(heading, placeholder);
}

function showScreen(screenName) {
  renderScreen(screenName);
  setScreenGuide(screenName);
  screenContent.scrollTop = 0;
}

homeButton.addEventListener("click", () => showScreen("Home"));

function setMenuHelpOpen(isOpen, restoreFocus = true) {
  menuHelpToggle.setAttribute("aria-expanded", String(isOpen));
  menuHelpToggle.setAttribute(
    "aria-label",
    isOpen ? "Close Menu Help" : "Open Menu Help",
  );
  menuHelpBackdrop.classList.toggle("is-open", isOpen);
  menuHelpBackdrop.inert = !isOpen;
  menuHelpPanel.classList.toggle("is-open", isOpen);
  menuHelpPanel.setAttribute("aria-hidden", String(!isOpen));
  menuHelpPanel.inert = !isOpen;
  navigationHeader.inert = isOpen;
  navigationLinks.inert = isOpen;

  if (isOpen) {
    menuHelpClose.focus();
  } else if (restoreFocus && !navigation.inert) {
    menuHelpToggle.focus();
  }
}

function setMenuOpen(isOpen) {
  if (!isOpen && menuHelpToggle.getAttribute("aria-expanded") === "true") {
    setMenuHelpOpen(false, false);
  }

  navigation.classList.toggle("is-open", isOpen);
  navigationOverlay.classList.toggle("is-open", isOpen);
  navigation.setAttribute("aria-hidden", String(!isOpen));
  navigation.inert = !isOpen;
  navigationOverlay.setAttribute("aria-hidden", String(!isOpen));
  navigationOverlay.inert = !isOpen;
  siteHeader.inert = isOpen;
  screenContent.inert = isOpen;
  document.body.style.overflow = isOpen ? "hidden" : "";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu",
  );

  if (isOpen) {
    navigationClose.focus();
  } else {
    menuToggle.focus();
  }
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(!navigation.classList.contains("is-open"));
});

navigationClose.addEventListener("click", () => setMenuOpen(false));
navigationOverlay.addEventListener("click", () => setMenuOpen(false));

menuHelpToggle.addEventListener("click", () => {
  setMenuHelpOpen(menuHelpToggle.getAttribute("aria-expanded") !== "true");
});
menuHelpClose.addEventListener("click", () => setMenuHelpOpen(false));
menuHelpBackdrop.addEventListener("click", () => setMenuHelpOpen(false));
menuHelpPanel.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    event.stopPropagation();
    setMenuHelpOpen(false);
  } else if (event.key === "Tab") {
    event.preventDefault();
    menuHelpClose.focus();
  }
});

navigation.addEventListener("click", (event) => {
  const selectedItem = event.target.closest("[data-screen]");

  if (!selectedItem) {
    return;
  }

  showScreen(selectedItem.dataset.screen);
  setMenuOpen(false);
});

screenContent.addEventListener("click", (event) => {
  const onboardingAction = event.target.closest("[data-onboarding-action]");
  if (onboardingAction) {
    const action = onboardingAction.dataset.onboardingAction;

    if (action === "start") {
      onboardingStep = 0;
      renderOnboardingStep();
    } else if (action === "skip") {
      showScreen("Home");
    } else if (action === "back") {
      saveOnboardingStep();
      if (onboardingStep === 0) {
        renderOnboardingWelcome();
      } else {
        onboardingStep -= 1;
        renderOnboardingStep();
      }
    } else if (action === "continue") {
      saveOnboardingStep();
      onboardingStep += 1;
      renderOnboardingStep();
    } else if (action === "skip-step") {
      saveOnboardingStep();
      if (onboardingStep === 3) {
        finishOnboarding();
      } else {
        onboardingStep += 1;
        renderOnboardingStep();
      }
    } else if (action === "finish") {
      finishOnboarding();
    }
    return;
  }

  const userGuideButton = event.target.closest("[data-user-guide]");
  if (userGuideButton) {
    openUserGuide(userGuideButton.dataset.userGuide);
    return;
  }

  const removeAllergyButton = event.target.closest("[data-remove-allergy]");

  if (removeAllergyButton) {
    const allergyIndex = Number(removeAllergyButton.dataset.removeAllergy);
    draftCustomFoodAllergies.splice(allergyIndex, 1);
    renderCustomAllergyTags(
      screenContent.querySelector(".custom-allergy-tags"),
      draftCustomFoodAllergies,
    );
    screenContent.querySelector(".custom-allergy-error").textContent = "";
    return;
  }

  const removeDislikedIngredientButton = event.target.closest(
    "[data-remove-disliked-ingredient]",
  );
  if (removeDislikedIngredientButton) {
    const ingredientIndex = Number(
      removeDislikedIngredientButton.dataset.removeDislikedIngredient,
    );
    draftCustomDislikedIngredients.splice(ingredientIndex, 1);
    renderCustomDislikedIngredientTags(
      screenContent.querySelector(".custom-allergy-tags"),
      draftCustomDislikedIngredients,
    );
    const error = screenContent.querySelector(".custom-allergy-error");
    if (error) {
      error.textContent = "";
    }
    return;
  }

  if (event.target.closest(".custom-disliked-ingredients .custom-allergy-add")) {
    const section = event.target.closest(".custom-disliked-ingredients");
    const input = section.querySelector(".custom-allergy-input");
    const error = section.querySelector(".custom-allergy-error");
    const ingredientName = input.value.trim();

    if (!ingredientName) {
      error.textContent = "Enter an ingredient name first.";
      input.focus();
      return;
    }

    const normalizedName = normalizeDislikedIngredientName(ingredientName);
    const predefinedDuplicate = dislikedIngredientOptions.some(
      (ingredient) =>
        normalizeDislikedIngredientName(ingredient) === normalizedName,
    );
    const customDuplicate = draftCustomDislikedIngredients.some(
      (ingredient) =>
        normalizeDislikedIngredientName(ingredient) === normalizedName,
    );

    if (predefinedDuplicate || customDuplicate) {
      error.textContent = "That disliked ingredient has already been added.";
      input.focus();
      return;
    }

    draftCustomDislikedIngredients.push(ingredientName);
    input.value = "";
    error.textContent = "";
    renderCustomDislikedIngredientTags(
      section.querySelector(".custom-allergy-tags"),
      draftCustomDislikedIngredients,
    );
    input.focus();
    return;
  }

  if (event.target.closest(".custom-allergy-add")) {
    const input = screenContent.querySelector(".custom-allergy-input");
    const error = screenContent.querySelector(".custom-allergy-error");
    const allergyName = input.value.trim();

    if (!allergyName) {
      error.textContent = "Enter an allergy name first.";
      input.focus();
      return;
    }

    const normalizedName = allergyName.toLocaleLowerCase();
    const isPredefinedDuplicate = foodAllergyOptions.some(
      (allergy) => allergy.toLocaleLowerCase() === normalizedName,
    );
    const isCustomDuplicate = draftCustomFoodAllergies.some(
      (allergy) => allergy.toLocaleLowerCase() === normalizedName,
    );

    if (isPredefinedDuplicate || isCustomDuplicate) {
      error.textContent = "That allergy has already been added.";
      input.focus();
      return;
    }

    draftCustomFoodAllergies.push(allergyName);
    input.value = "";
    error.textContent = "";
    renderCustomAllergyTags(
      screenContent.querySelector(".custom-allergy-tags"),
      draftCustomFoodAllergies,
    );
    input.focus();
    return;
  }

  const profileSetting = event.target.closest("[data-profile-setting]");

  if (profileSetting?.dataset.profileSetting) {
    const settingScreens = {
      "dietary-preferences": "Dietary Preferences",
      "cooking-time": "Preferred Cooking Time",
      "food-allergies": "Food Allergies",
      "disliked-ingredients": "Disliked Ingredients",
      "cooking-skill": "Cooking Skill Level",
    };
    showScreen(settingScreens[profileSetting.dataset.profileSetting]);
    return;
  }

  const selectedItem = event.target.closest("[data-screen]");

  if (selectedItem) {
    showScreen(selectedItem.dataset.screen);
    return;
  }

  const timeEditButton = event.target.closest("[data-time-edit]");
  if (timeEditButton) {
    const form = timeEditButton.closest("form");
    const picker = timeEditButton.closest(".planner-time-picker");
    const activeField = timeEditButton.dataset.timeEdit;
    const timeValue = form.querySelector(`#planner-${activeField}`).value;
    const [hours, minutes] = timeValue.split(":").map(Number);
    picker.querySelector(".planner-wheel").dataset.activeTimeField = activeField;
    for (const button of picker.querySelectorAll("[data-time-edit]")) {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.timeEdit === activeField),
      );
    }
    const hourList = picker.querySelector('[data-wheel-unit="hour"]');
    const minuteList = picker.querySelector('[data-wheel-unit="minute"]');
    hourList.setAttribute("aria-label", `Select ${activeField} hour`);
    minuteList.setAttribute("aria-label", `Select ${activeField} minute`);
    scrollPlannerWheelToValue(hourList, hours);
    scrollPlannerWheelToValue(minuteList, minutes);
    return;
  }

  const activityAction = event.target.closest("[data-activity-action]");
  if (activityAction) {
    const action = activityAction.dataset.activityAction;
    const activityId = Number(activityAction.dataset.activityId);

    if (action === "cancel-edit") {
      editingActivityId = null;
      showScreen("Smart Student Planner");
      screenContent.querySelector("#planner-course")?.focus({ preventScroll: true });
      return;
    }

    const activityIndex = studentActivities.findIndex(
      (activity) => activity.id === activityId,
    );
    if (activityIndex === -1) {
      return;
    }

    if (action === "edit") {
      editingActivityId = activityId;
      showScreen("Smart Student Planner");
      screenContent.querySelector("#planner-course")?.focus({ preventScroll: true });
    } else if (action === "delete") {
      studentActivities.splice(activityIndex, 1);
      if (editingActivityId === activityId) {
        editingActivityId = null;
      }
      showScreen("Smart Student Planner");
    }
    return;
  }

  if (event.target.closest(".add-food-button")) {
    openAddFoodDialog();
    return;
  }

  const ingredientAction = event.target.closest("[data-ingredient-action]");

  if (ingredientAction) {
    const ingredient = ingredients.find(
      (item) => item.id === ingredientAction.dataset.ingredientId,
    );

    if (!ingredient) {
      return;
    }

    if (ingredientAction.dataset.ingredientAction === "edit") {
      openAddFoodDialog(ingredient);
    } else {
      deletingIngredientId = ingredient.id;
      deleteConfirmationMessage.textContent = `Are you sure you want to delete ${ingredient.name}?`;
      openPhoneDialog(deleteConfirmationDialog, cancelDeleteButton);
    }
  }
});

screenContent.addEventListener(
  "scroll",
  (event) => {
    const list = event.target.closest?.(".planner-wheel-list");
    if (list) {
      updatePlannerWheelValue(list);
    }
  },
  true,
);

screenContent.addEventListener("pointerdown", (event) => {
  const list = event.target.closest(".planner-wheel-list");
  if (!list || event.pointerType !== "mouse") {
    return;
  }
  list.dataset.dragStartY = String(event.clientY);
  list.dataset.dragStartScroll = String(list.scrollTop);
  list.setPointerCapture(event.pointerId);
});

screenContent.addEventListener("pointermove", (event) => {
  const list = event.target.closest(".planner-wheel-list");
  if (!list || !list.hasPointerCapture(event.pointerId) || event.buttons !== 1) {
    return;
  }
  list.scrollTop =
    Number(list.dataset.dragStartScroll) + Number(list.dataset.dragStartY) - event.clientY;
});

screenContent.addEventListener("pointerup", (event) => {
  const list = event.target.closest(".planner-wheel-list");
  if (list?.hasPointerCapture(event.pointerId)) {
    list.releasePointerCapture(event.pointerId);
    delete list.dataset.dragStartY;
    delete list.dataset.dragStartScroll;
  }
});

screenContent.addEventListener("submit", (event) => {
  const settingsForm = event.target.closest('[data-form="planner-settings"]');
  if (settingsForm) {
    event.preventDefault();
    updateCookingAvailabilitySettings();
    return;
  }

  const plannerForm = event.target.closest('[data-form="planner-activity"]');

  if (plannerForm) {
    event.preventDefault();
    const dayInput = plannerForm.querySelector("#planner-day");
    const activityTypeInput = plannerForm.querySelector("#planner-activity-type");
    const courseInput = plannerForm.querySelector("#planner-course");
    const startInput = plannerForm.querySelector("#planner-start");
    const endInput = plannerForm.querySelector("#planner-end");
    const formError = plannerForm.querySelector(".planner-form-error");

    if (!plannerForm.reportValidity()) {
      return;
    }

    formError.textContent = "";
    const validation = validateStudentClass(
      dayInput.value,
      startInput.value,
      endInput.value,
      courseInput.value.trim(),
      activityTypeInput.value,
    );
    if (validation.error) {
      formError.textContent = validation.error;
      plannerForm.querySelector(
        `[data-time-edit="${validation.error.includes("End time") ? "end" : "start"}"]`,
      )?.focus();
      return;
    }

    if (editingActivityId === null) {
      studentActivities.push({ id: nextActivityId++, ...validation.studentClass });
    } else {
      const activity = studentActivities.find((item) => item.id === editingActivityId);
      if (!activity) {
        editingActivityId = null;
        showScreen("Smart Student Planner");
        return;
      }
      Object.assign(activity, validation.studentClass);
      editingActivityId = null;
    }
    showScreen("Smart Student Planner");
    screenContent.querySelector("#planner-course")?.focus({ preventScroll: true });
    return;
  }

  const recipeForm = event.target.closest('[data-form="recipe-personalization"]');

  if (recipeForm) {
    event.preventDefault();
    const budgetInput = recipeForm.querySelector("#recipe-budget");
    const customServingsInput = recipeForm.querySelector(
      "#recipe-custom-servings",
    );
    const status = recipeForm.querySelector(".recipes-status");

    if (!recipeForm.reportValidity()) {
      return;
    }

    const selectedBudget = Number(budgetInput.value);
    const selectedServings = recipeCustomServingsEnabled
      ? customServingsInput.valueAsNumber
      : Number(recipeForm.querySelector("#recipe-servings").value);
    if (
      !Number.isInteger(selectedBudget) ||
      selectedBudget < 0 ||
      selectedBudget > 20 ||
      !Number.isInteger(selectedServings) ||
      selectedServings < 1
    ) {
      if (recipeCustomServingsEnabled) {
        const errorMessage = "Enter a whole number of servings, starting at 1.";
        customServingsError.textContent = errorMessage;
        customServingsInput.setCustomValidity(errorMessage);
        customServingsInput.reportValidity();
      }
      return;
    }

    recipeBudget = selectedBudget;
    recipeServings = selectedServings;
    const budgetMatches = recipesDatabase.filter(
      (recipe) => recipe.extraCost <= recipeBudget,
    );
    const restrictions = [
      ...foodAllergies,
      ...customFoodAllergies,
    ];
    const preferences = [
      ...dislikedIngredients,
      ...customDislikedIngredients,
    ];
    const matchedRecipes = budgetMatches.filter(
      (recipe) =>
        !recipeContainsRestrictedIngredient(recipe, restrictions) &&
        !recipeContainsRestrictedIngredient(recipe, preferences),
    );
    const allPreferenceMatchesExcluded =
      preferences.length > 0 &&
      budgetMatches.length > 0 &&
      budgetMatches.every((recipe) =>
        recipeContainsRestrictedIngredient(recipe, preferences),
      );
    const resultsScreen = document.createElement("section");
    resultsScreen.className = "recipes-screen";
    resultsScreen.append(createProfileBackButton("Find Recipes"));
    const heading = document.createElement("h2");
    heading.textContent = matchedRecipes.length > 0
      ? "Suggested Recipes"
      : "No Recipes Found";
    const subtitle = document.createElement("p");
    subtitle.className = "recipes-subtitle";
    subtitle.textContent = matchedRecipes.length > 0
      ? `Based on your €${recipeBudget} budget, you can make these recipes:`
      : allPreferenceMatchesExcluded
        ? "No recipes match your preferences right now. Try adjusting your disliked ingredients."
        : `No recipes fit your €${recipeBudget} budget. Try increasing your budget.`;
    resultsScreen.append(heading, subtitle);

    const grid = document.createElement("div");
    grid.className = "recipe-card-grid";
    matchedRecipes.forEach((recipe) => {
      grid.append(
        createRecipeCard(recipe, () => {
          showRecipeDetails(recipe, () => {
            screenContent.replaceChildren(resultsScreen);
            setScreenGuide("Find Recipes");
          });
        }),
      );
    });

    if (matchedRecipes.length > 0) {
      resultsScreen.append(grid);
    }

    screenContent.replaceChildren(resultsScreen);
    setScreenGuide("Find Recipes");
    return;
  }

  const preferenceForm = event.target.closest(
    '[data-form="edit-profile"], [data-form="dietary-preferences"], [data-form="cooking-time"], [data-form="food-allergies"], [data-form="disliked-ingredients"], [data-form="cooking-skill"]',
  );

  if (!preferenceForm) {
    return;
  }

  event.preventDefault();
  const formData = new FormData(preferenceForm);
  const formName = preferenceForm.dataset.form;

  if (formName === "edit-profile") {
    const nameInput = preferenceForm.querySelector("#profile-name");
    const usernameInput = preferenceForm.querySelector("#profile-username");
    const name = nameInput.value.trim();
    const username = usernameInput.value.trim();

    nameInput.setCustomValidity(name ? "" : "Enter your name.");
    usernameInput.setCustomValidity(username ? "" : "Enter your username.");

    if (!preferenceForm.reportValidity()) {
      return;
    }

    profileDetails = {
      name,
      username,
      gender: formData.get("gender"),
      selfDescribedGender: formData.get("gender") === "Self-describe"
        ? formData.get("selfDescribedGender").trim()
        : "",
    };
    showScreen("Profile");
    return;
  }

  if (formName === "food-allergies") {
    foodAllergies = formData.getAll("foodAllergies");
    customFoodAllergies = [...draftCustomFoodAllergies];
    showScreen("Profile");
    return;
  }

  if (formName === "disliked-ingredients") {
    dislikedIngredients = formData.getAll("dislikedIngredients");
    customDislikedIngredients = [...draftCustomDislikedIngredients];
    showScreen("Profile");
    return;
  }

  if (formName === "cooking-skill") {
    const selectedSkill = formData.get("cookingSkill");
    if (typeof selectedSkill !== "string") {
      return;
    }
    cookingSkillLevel = selectedSkill;
    showScreen("Profile");
    return;
  }

  const isCookingTime = formName === "cooking-time";
  const selectedPreference = formData.get(isCookingTime ? "cookingTime" : "dietaryPreference");

  if (typeof selectedPreference !== "string") {
    return;
  }

  if (isCookingTime) {
    preferredCookingTime = selectedPreference;
  } else {
    dietaryPreference = selectedPreference;
  }
  showScreen("Profile");
});

screenContent.addEventListener("input", (event) => {
  if (event.target.matches("#profile-name, #profile-username")) {
    event.target.setCustomValidity("");
  }
});

screenContent.addEventListener("change", (event) => {
  if (event.target.matches("#profile-gender")) {
    screenContent.querySelector(".edit-profile-self-description").hidden =
      event.target.value !== "Self-describe";
  }

  if (event.target.matches(".onboarding-screen input")) {
    if (event.target.name === "foodAllergies") {
      const allergyInputs = screenContent.querySelectorAll(
        'input[name="foodAllergies"]',
      );
      if (event.target.value === "None" && event.target.checked) {
        for (const input of allergyInputs) {
          if (input !== event.target) {
            input.checked = false;
          }
        }
      } else if (event.target.checked) {
        screenContent.querySelector(
          'input[name="foodAllergies"][value="None"]',
        ).checked = false;
      }
    }
    saveOnboardingStep();
  }

  if (event.target.matches('[data-form="planner-settings"] input')) {
    updateCookingAvailabilitySettings();
  }
});

screenContent.addEventListener("input", (event) => {
  if (event.target.matches("#planner-course, #planner-day, #planner-activity-type")) {
    const formError = screenContent.querySelector(".planner-form-error");
    if (formError) {
      formError.textContent = "";
    }
  }

  if (event.target.matches('[data-form="planner-settings"] input')) {
    updateCookingAvailabilitySettings();
  }
});

screenContent.addEventListener("keydown", (event) => {
  if (
    event.key === "Enter" &&
    event.target.matches(".custom-disliked-ingredients .custom-allergy-input")
  ) {
    event.preventDefault();
    screenContent
      .querySelector(".custom-disliked-ingredients .custom-allergy-add")
      ?.click();
  }
  const wheelList = event.target.closest(".planner-wheel-list");
  if (wheelList) {
    const options = [...wheelList.children];
    const currentIndex = Number(wheelList.dataset.selectedIndex || 0);
    const pageStep = wheelList.dataset.wheelUnit === "hour" ? 6 : 12;
    const keySteps = {
      ArrowDown: 1,
      ArrowUp: -1,
      PageDown: pageStep,
      PageUp: -pageStep,
      Home: -currentIndex,
      End: options.length - currentIndex - 1,
    };
    if (Object.hasOwn(keySteps, event.key)) {
      event.preventDefault();
      const nextIndex = Math.max(
        0,
        Math.min(options.length - 1, currentIndex + keySteps[event.key]),
      );
      scrollPlannerWheelToValue(
        wheelList,
        Number(options[nextIndex].dataset.value),
        "smooth",
      );
    }
    return;
  }

  if (
    event.key === "Enter" &&
    event.target.matches(".custom-allergy-input")
  ) {
    event.preventDefault();
    screenContent.querySelector(".custom-allergy-add").click();
  }
});

document.querySelector("#cancel-add-food").addEventListener("click", () => {
  closePhoneDialog(addFoodDialog);
});

addFoodDialog.addEventListener("close", () => {
  if (!addFoodDialog.open) {
    restorePhoneDialog(addFoodDialog);
    resetAddFoodDialog();
  }
});

cancelDeleteButton.addEventListener("click", () => {
  closePhoneDialog(deleteConfirmationDialog);
});

confirmDeleteButton.addEventListener("click", () => {
  if (deletingIngredientId === null) {
    return;
  }

  const ingredientIndex = ingredients.findIndex(
    (ingredient) => ingredient.id === deletingIngredientId,
  );

  if (ingredientIndex !== -1) {
    ingredients.splice(ingredientIndex, 1);
    refreshIngredientViews();
  }

  deletingIngredientId = null;
  closePhoneDialog(deleteConfirmationDialog);
  screenContent.querySelector(".add-food-button")?.focus();
});

deleteConfirmationDialog.addEventListener("close", () => {
  if (!deleteConfirmationDialog.open) {
    restorePhoneDialog(deleteConfirmationDialog);
    deletingIngredientId = null;
  }
});

foodNameInput.addEventListener("input", () => {
  foodNameInput.setCustomValidity("");
});

expirationDateInput.addEventListener("change", () => {
  expirationDateInput.setCustomValidity("");
});

knowExpirationDateInput.addEventListener("change", () => {
  const knowsDate = knowExpirationDateInput.checked;
  expirationDatePanel.hidden = !knowsDate;
  expirationDateInput.disabled = !knowsDate;
  expirationDateInput.required = knowsDate;
  expirationDateInput.setCustomValidity("");
  if (knowsDate) {
    expirationDateInput.focus();
  } else {
    expirationDateInput.value = "";
  }
});

addFoodForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(addFoodForm);
  const category = formData.get("category");
  const name = formData.get("name").trim();
  const knowsExpirationDate = knowExpirationDateInput.checked;
  const expirationDate = knowsExpirationDate
    ? String(formData.get("expirationDate") || "")
    : null;

  foodNameInput.setCustomValidity(name ? "" : "Enter a food name.");
  expirationDateInput.setCustomValidity(
    knowsExpirationDate &&
    expirationDate &&
    expirationDate < getTodayDateString()
      ? "Expiration date cannot be in the past."
      : "",
  );

  if (!addFoodForm.reportValidity()) {
    return;
  }

  const savedIngredientId = editingIngredientId;

  if (savedIngredientId) {
    const ingredient = ingredients.find((item) => item.id === savedIngredientId);

    if (!ingredient) {
      closePhoneDialog(addFoodDialog);
      return;
    }

    Object.assign(ingredient, {
      category,
      name,
      expirationDate,
      expiresInDays: expirationDate ? getDaysUntilDate(expirationDate) : null,
      icon: categoryIcons[category],
    });
  } else {
    ingredients.push({
      id: `ingredient-${nextIngredientId++}`,
      category,
      name,
      expirationDate,
      expiresInDays: expirationDate ? getDaysUntilDate(expirationDate) : null,
      icon: categoryIcons[category],
    });
  }

  closePhoneDialog(addFoodDialog);
  refreshIngredientViews();
  const savedIngredientEditButton = Array.from(
    screenContent.querySelectorAll('[data-ingredient-action="edit"]'),
  ).find((button) => button.dataset.ingredientId === savedIngredientId) ??
    screenContent.querySelector(".add-food-button");
  savedIngredientEditButton?.focus();
});

updateFridgeCount();
renderUseFirst();
setScreenGuide("Home");

document.addEventListener("keydown", (event) => {
  if (!navigation.classList.contains("is-open")) {
    return;
  }

  if (event.key === "Escape") {
    setMenuOpen(false);
    return;
  }

  if (event.key === "Tab") {
    const focusableItems = navigation.querySelectorAll("button:not([disabled])");
    const firstItem = focusableItems[0];
    const lastItem = focusableItems[focusableItems.length - 1];

    if (event.shiftKey && document.activeElement === firstItem) {
      event.preventDefault();
      lastItem.focus();
    } else if (!event.shiftKey && document.activeElement === lastItem) {
      event.preventDefault();
      firstItem.focus();
    }
  }
});

const reducedMotionPreference = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

window.setTimeout(() => {
  splashScreen.classList.add("is-leaving");
  splashScreen.setAttribute("aria-hidden", "true");
  splashScreen.inert = true;

  window.setTimeout(
    () => {
      splashScreen.hidden = true;
      for (const [element, wasInert] of splashInertStates) {
        element.inert = wasInert;
      }
      renderOnboardingWelcome();
    },
    reducedMotionPreference ? 30 : 340,
  );
}, reducedMotionPreference ? 1950 : 1680);