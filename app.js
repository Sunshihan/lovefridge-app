const DISH_CATALOG = [
  { id: 'pasta', name: 'Pasta', ingredients: ['pasta', 'tomato', 'onion'] },
  { id: 'omelette', name: 'Omelette', ingredients: ['egg', 'milk', 'onion'] },
  { id: 'beef-stew', name: 'Beef Stew', ingredients: ['beef', 'onion', 'tomato'] },
  {
    id: 'tomato-egg',
    name: 'Tomato Egg',
    ingredients: ['egg', 'tomato'],
    requirements: { egg: 1, tomato: 1 }
  },
  {
    id: 'braised-eggplant-potato',
    name: 'Braised Eggplant with Potatoes',
    ingredients: ['eggplant', 'potato', 'garlic'],
    requirements: { eggplant: 1, potato: 1, garlic: 0.25 }
  },
  {
    id: 'potato-green-pepper',
    name: 'Potatoes with Green Peppers',
    ingredients: ['potato', 'green pepper'],
    requirements: { potato: 1, 'green pepper': 1 }
  },
  {
    id: 'napa-cabbage-tofu',
    name: 'Napa Cabbage with Tofu',
    ingredients: ['napa cabbage', 'tofu', 'garlic'],
    requirements: { 'napa cabbage': 1, tofu: 1, garlic: 0.25 }
  },
  {
    id: 'braised-pork-ribs',
    name: 'Braised Pork Ribs',
    ingredients: ['pork ribs', 'ginger', 'garlic'],
    requirements: { 'pork ribs': 1, ginger: 0.25, garlic: 0.25 }
  },
  {
    id: 'dry-fried-green-beans',
    name: 'Dry-Fried Green Beans',
    ingredients: ['green beans', 'ground pork', 'garlic'],
    requirements: { 'green beans': 1, 'ground pork': 1, garlic: 0.25 }
  },
  {
    id: 'steamed-fish',
    name: 'Steamed Fish',
    ingredients: ['fish', 'ginger', 'green onion'],
    requirements: { fish: 1, ginger: 0.25, 'green onion': 0.25 }
  },
  {
    id: 'braised-chicken-wings',
    name: 'Braised Chicken Wings',
    ingredients: ['chicken wings', 'ginger', 'garlic'],
    requirements: { 'chicken wings': 1, ginger: 0.25, garlic: 0.25 }
  },
  {
    id: 'garlic-bok-choy',
    name: 'Garlic Stir-Fried Bok Choy',
    ingredients: ['bok choy', 'garlic'],
    requirements: { 'bok choy': 1, garlic: 0.25 }
  },
  {
    id: 'garlic-spinach',
    name: 'Garlic Stir-Fried Spinach',
    ingredients: ['spinach', 'garlic'],
    requirements: { spinach: 1, garlic: 0.25 }
  },
  {
    id: 'cucumber-scrambled-eggs',
    name: 'Cucumber Scrambled Eggs',
    ingredients: ['egg', 'cucumber', 'garlic'],
    requirements: { egg: 1, cucumber: 1, garlic: 0.25 }
  },
  {
    id: 'scallion-lamb-stir-fry',
    name: 'Scallion Stir-Fried Lamb',
    ingredients: ['lamb', 'green onion', 'ginger'],
    requirements: { lamb: 1, 'green onion': 0.25, ginger: 0.25 }
  },
  {
    id: 'braised-beef-brisket-tomato',
    name: 'Braised Beef Brisket with Tomatoes',
    ingredients: ['beef brisket', 'tomato', 'ginger', 'garlic'],
    requirements: { 'beef brisket': 1, tomato: 1, ginger: 0.25, garlic: 0.25 }
  },
  {
    id: 'egg-fried-rice',
    name: 'Egg Fried Rice',
    ingredients: ['rice', 'egg', 'green onion'],
    requirements: { rice: 1, egg: 1, 'green onion': 0.25 }
  }
];

const INGREDIENT_SUGGESTIONS = ['egg', 'chicken', 'rice', 'spinach', 'tomato', 'milk', 'onion'];
const COMMON_INGREDIENTS = [
  'egg',
  'chicken',
  'rice',
  'spinach',
  'tomato',
  'milk',
  'onion',
  'garlic',
  'broccoli',
  'green pepper',
  'mushroom',
  'potato',
  'eggplant',
  'napa cabbage',
  'tofu',
  'pork ribs',
  'green beans',
  'ground pork',
  'pork',
  'fish',
  'chicken wings',
  'bok choy',
  'cucumber',
  'ginger',
  'green onion',
  'lamb',
  'beef brisket',
  'beef',
  'carrot',
  'cheese'
];
const SCAN_ASSIST_FALLBACK_INGREDIENTS = [
  'tomato',
  'mushroom',
  'carrot',
  'green pepper',
  'onion',
  'spinach',
  'broccoli',
  'cucumber'
];

const PROTEIN_INGREDIENTS = new Set([
  'tofu',
  'egg',
  'chicken',
  'chicken wings',
  'beef',
  'beef brisket',
  'pork',
  'pork ribs',
  'ground pork',
  'lamb',
  'fish',
  'shrimp',
  'duck'
]);

const INGREDIENT_ALIAS = {
  eggs: 'egg',
  tomatoes: 'tomato',
  potatoes: 'potato',
  'green peppers': 'green pepper',
  cucumbers: 'cucumber',
  'green onions': 'green onion'
};

const DISH_ICONS = {
  'Fried Rice': '🍚',
  'Chicken Stir Fry': '🍗',
  Pasta: '🍝',
  Omelette: '🍳',
  'Beef Stew': '🥘',
  'Tomato Egg': '🍅',
  'Vegetable Stir Fry': '🥬',
  'Braised Eggplant with Potatoes': '🍆',
  'Potatoes with Green Peppers': '🍳',
  'Napa Cabbage with Tofu': '🥬',
  'Braised Pork Ribs': '🍖',
  'Dry-Fried Green Beans': '🍳',
  'Steamed Fish': '🐟',
  'Braised Chicken Wings': '🍗',
  'Garlic Stir-Fried Bok Choy': '🍳',
  'Garlic Stir-Fried Spinach': '🍳',
  'Cucumber Scrambled Eggs': '🥒',
  'Scallion Stir-Fried Lamb': '🍳',
  'Braised Beef Brisket with Tomatoes': '🥩',
  'Egg Fried Rice': '🍚'
};

const DISH_ZH = {
  'Fried Rice': '炒饭',
  'Chicken Stir Fry': '鸡肉炒菜',
  Pasta: '意面',
  Omelette: '煎蛋饼',
  'Beef Stew': '炖牛肉',
  'Tomato Egg': '番茄炒蛋',
  'Vegetable Stir Fry': '素炒时蔬',
  'Braised Eggplant with Potatoes': '土豆烧茄子',
  'Potatoes with Green Peppers': '青椒土豆丝',
  'Napa Cabbage with Tofu': '白菜炖豆腐',
  'Braised Pork Ribs': '红烧排骨',
  'Dry-Fried Green Beans': '干煸四季豆',
  'Steamed Fish': '清蒸鱼',
  'Braised Chicken Wings': '红烧鸡翅',
  'Garlic Stir-Fried Bok Choy': '蒜蓉炒小白菜',
  'Garlic Stir-Fried Spinach': '蒜蓉炒菠菜',
  'Cucumber Scrambled Eggs': '黄瓜炒蛋',
  'Scallion Stir-Fried Lamb': '葱爆羊肉',
  'Braised Beef Brisket with Tomatoes': '番茄炖牛腩',
  'Egg Fried Rice': '蛋炒饭'
};

const INGREDIENT_ZH = {
  egg: '鸡蛋',
  chicken: '鸡肉',
  rice: '米饭',
  spinach: '菠菜',
  tomato: '番茄',
  milk: '牛奶',
  onion: '洋葱',
  beef: '牛肉',
  pasta: '意面',
  garlic: '大蒜',
  broccoli: '西兰花',
  'green pepper': '青椒',
  mushroom: '蘑菇',
  potato: '土豆',
  eggplant: '茄子',
  'napa cabbage': '大白菜',
  tofu: '豆腐',
  'pork ribs': '排骨',
  'green beans': '四季豆',
  'ground pork': '猪肉末',
  pork: '猪肉',
  fish: '鱼',
  'chicken wings': '鸡翅',
  'bok choy': '小白菜',
  cucumber: '黄瓜',
  ginger: '姜',
  'green onion': '葱',
  lamb: '羊肉',
  'beef brisket': '牛腩',
  carrot: '胡萝卜',
  cheese: '奶酪'
};

const API_BASE = document.querySelector('meta[name="lovefridge-api-base"]')?.content.replace(/\/$/, '') || '/api/v1';
const AUTH_TOKEN_KEY = 'lovefridge-auth-token';
let authToken = sessionStorage.getItem(AUTH_TOKEN_KEY) || '';
let currentUser = null;
let remoteStateReady = false;
let remoteSaveTimer = null;

const I18N = {
  en: {
    language_toggle: '中',
    landing_line_1: 'Know What to Cook',
    landing_line_2: '& What to Buy',
    get_started: 'Get Started',
    recipe_tab: 'Recipe',
    inventory_tab: 'Inventory',
    plan_tab: 'Plan',
    shopping_tab: 'Shopping',
    setup_step_2_of_3: 'Step 1 of 2',
    setup_step_3_of_3: 'Step 2 of 2',
    back: 'Back',
    start_over: 'Start over',
    step_1_of_2: 'Step 1 of 2',
    step_2_of_2: 'Step 2 of 2',
    home_dish_library: '🏠 Home Recipe',
    fridge_inventory_title: 'Fridge Inventory',
    what_to_cook_title: '🥘 Plan to Cook',
    number_of_dishes: 'Number of dishes for the day',
    inspire_me: 'Inspire me',
    suggest_another: 'Suggest another',
    done_today: "🎉 You're all set for today, enjoy cooking !",
    recommended_dishes: '🍲 Recommended dishes',
    you_have: '✅ You have',
    missing_ingredients: '🛒 Missing ingredients',
    add_missing_to_list: 'Shop the Missing',
    cook_this: 'Cook this',
    fridge_inventory_card: 'Fridge inventory',
    shopping_list: '🛍️ Shopping List',
    mark_bought_hint: 'Mark bought to move item into your fridge.',
    add: 'Add',
    add_ingredients: 'Add Ingredients',
    done: 'Done',
    save_and_next: 'Next',
    save_changes: 'Save',
    add_dish: 'Add Dish',
    dish_name_placeholder: 'Dish name',
    save_dish: 'Save Dish',
    cancel: 'Cancel',
    remove: 'Remove',
    cooked: 'Cooked',
    select_dish_hint: 'Select through each dish to see details.',
    none_yet: '🫙 None yet',
    no_ingredients_added: 'No ingredients added yet',
    no_dishes_yet: 'No dishes yet',
    inventory_empty: 'Inventory is empty',
    no_ingredients_yet: 'No ingredients yet',
    no_missing_ingredients_yet: '🫶 No missing ingredients yet',
    mark_bought: 'Mark bought',
    added_to_shopping: '🛍️ Added to shopping list',
    nothing_missing: '🎉 Nothing missing',
    added_missing_hint: 'Added missing items ({count}) to shopping list.'
    ,
    dish_n: 'Dish {n}',
    ready_now: 'Ready now',
    missing_n: '{count} missing',
    upload_fridge_photo: 'Upload fridge photo',
    scan_with_ollama: 'Scan',
    scan_detected_add: 'Add detected items',
    scan_detected_cancel: 'Cancel',
    scan_select_photo_first: 'Please upload a photo first.',
    scan_uploaded_ready: 'Photo uploaded, please scan.',
    scan_running: 'Analyzing photo ...',
    scan_no_items: 'No known ingredients detected. Try another photo.',
    scan_assist_pick: 'Could not auto-detect confidently. Please review suggested ingredients below.',
    scan_error: 'Scan failed. Please check deployment env and try again.',
    scan_error_functions_missing: 'Scan is unavailable in static preview. Deploy with Netlify Functions.',
    scan_error_missing_token: 'Scan is not configured: missing GOOGLE_VISION_API_KEY.',
    scan_error_invalid_token: 'Scan auth failed: invalid Google Vision API key.',
    scan_error_rate_limit: 'Scan is temporarily rate-limited. Please try again soon.',
    scan_error_model_unavailable: 'Scan model is unavailable right now. Please retry later.',
    scan_error_heic_convert: 'Could not process HEIC/HEIF photo. Please try another image.',
    scan_error_detail_prefix: 'Scan failed:',
    scan_added: 'Added detected items to inventory.'
  },
  zh: {
    language_toggle: 'EN',
    landing_line_1: '知道做什么',
    landing_line_2: '也知道买什么',
    get_started: '开始',
    recipe_tab: '食谱',
    inventory_tab: '库存',
    plan_tab: '计划',
    shopping_tab: '购物',
    setup_step_2_of_3: '第 1 步（共 2 步）',
    setup_step_3_of_3: '第 2 步（共 2 步）',
    back: '返回',
    start_over: '重新开始',
    step_1_of_2: '第 1 步（共 2 步）',
    step_2_of_2: '第 2 步（共 2 步）',
    home_dish_library: '🏠 家常食谱',
    fridge_inventory_title: '冰箱库存',
    what_to_cook_title: '🥘 做饭计划',
    number_of_dishes: '今天做菜数量',
    inspire_me: '给我灵感',
    suggest_another: '换一组',
    done_today: '🎉 今天已安排好，做饭愉快！',
    recommended_dishes: '🍲 推荐菜品',
    you_have: '✅ 现有食材',
    missing_ingredients: '🛒 缺少食材',
    add_missing_to_list: '购买缺少食材',
    cook_this: '做这道',
    fridge_inventory_card: '冰箱库存',
    shopping_list: '🛍️ 购物清单',
    mark_bought_hint: '点“已购买”后会自动加入冰箱。',
    add: '添加',
    add_ingredients: '添加食材',
    done: '完成',
    save_and_next: '下一步',
    save_changes: '保存',
    add_dish: '添加菜品',
    dish_name_placeholder: '菜名',
    save_dish: '保存菜品',
    cancel: '取消',
    remove: '删除',
    cooked: '已做',
    select_dish_hint: '请逐个选择菜品查看详情。',
    none_yet: '🫙 暂无',
    no_ingredients_added: '还未添加食材',
    no_dishes_yet: '还没有菜品',
    inventory_empty: '库存为空',
    no_ingredients_yet: '暂无食材',
    no_missing_ingredients_yet: '🫶 暂无缺少食材',
    mark_bought: '已购买',
    added_to_shopping: '🛍️ 已加入购物清单',
    nothing_missing: '🎉 不缺食材',
    added_missing_hint: '已把缺少食材（{count}）加入购物清单。',
    dish_n: '第{n}道',
    ready_now: '可直接做',
    missing_n: '缺 {count} 项',
    upload_fridge_photo: '上传冰箱照片',
    scan_with_ollama: '扫描',
    scan_detected_add: '添加识别结果',
    scan_detected_cancel: '取消',
    scan_select_photo_first: '请先上传照片。',
    scan_uploaded_ready: '照片已上传',
    scan_running: '正在分析照片...',
    scan_no_items: '未识别到已知食材，请换一张照片。',
    scan_assist_pick: '暂未可靠识别。请在下方建议食材中勾选并调整。',
    scan_error: '识别失败，请检查部署环境后重试。',
    scan_error_functions_missing: '当前为静态预览，无法扫描。请使用 Netlify Functions 部署。',
    scan_error_missing_token: '扫描未配置：缺少 GOOGLE_VISION_API_KEY。',
    scan_error_invalid_token: '扫描鉴权失败：Google Vision API Key 无效。',
    scan_error_rate_limit: '扫描请求过多，请稍后重试。',
    scan_error_model_unavailable: '扫描模型暂不可用，请稍后再试。',
    scan_error_heic_convert: '无法处理 HEIC/HEIF 照片，请换一张图片。',
    scan_error_detail_prefix: '扫描失败：',
    scan_added: '已将识别食材加入库存。'
  }
};

const state = {
  selectedDishIds: new Set(),
  customDishes: [],
  customIngredients: [],
  fridgeInventory: new Map(),
  ingredientFirstAdded: {},
  shoppingItems: new Map(),
  recommendationCount: 1,
  recommendationIndex: 0,
  recommendationCursorByDate: {},
  decidedDishesByDate: {},
  recommendationSlotsByDate: {},
  recommendationVisibleByDate: {},
  selectedRecommendationDishByDate: {},
  missingAddedDishesByDate: {},
  seenRecommendationCombosByDate: {},
  allSetCelebratedByDate: {},
  currentRecommendation: null,
  history: [],
  currentPage: null,
  activeTab: 'plan',
  splashTimer: null,
  language: 'en',
  onboardingComplete: false,
  setupProgress: {
    recipe: false,
    inventory: false
  },
  lastOpenedDate: null,
  lastCookedByDate: {},
  selectedDateKey: null
};

const screen = document.getElementById('screen');

const tabFeedbackState = {
  badges: {
    inventory: null,
    shopping: null
  },
  timers: {
    inventory: null,
    shopping: null
  },
  pendingHighlights: {
    inventory: false,
    shopping: false
  }
};

function getDateKey(dateObj) {
  return `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, '0')}-${String(dateObj.getDate()).padStart(2, '0')}`;
}

function getTodayKey() {
  return getDateKey(new Date());
}

function currentLocale() {
  return state.language === 'zh' ? 'zh-CN' : undefined;
}

function t(key, params = {}) {
  const table = I18N[state.language] || I18N.en;
  const fallback = I18N.en[key] || key;
  const phrase = table[key] || fallback;
  return String(phrase).replace(/\{(\w+)\}/g, (_m, k) => (params[k] ?? `{${k}}`));
}

function dateFromKey(key) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function getPreviousDateKey(key) {
  const d = dateFromKey(key);
  d.setDate(d.getDate() - 1);
  return getDateKey(d);
}

function formatDateLabel(key) {
  const d = dateFromKey(key);
  return d.toLocaleDateString(currentLocale(), {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });
}

function applyTabFeedbackUI() {
  screen.querySelectorAll('.tab-link[data-tab]').forEach((button) => {
    const tabId = button.dataset.tab;
    if (!tabId) return;
    const badgeValue = tabFeedbackState.badges[tabId];
    button.classList.toggle('tab-link-pulse', Boolean(badgeValue));

    let badge = button.querySelector('.tab-badge');
    if (!badgeValue) {
      if (badge) badge.remove();
      return;
    }

    if (!badge) {
      badge = document.createElement('span');
      badge.className = 'tab-badge';
      button.appendChild(badge);
    }
    badge.textContent = `+${badgeValue}`;
  });
}

function triggerTabFeedback(tabId, count = 1, { highlight = true } = {}) {
  if (!(tabId in tabFeedbackState.badges)) return;
  const normalizedCount = Math.max(1, Math.ceil(Number(count) || 1));
  tabFeedbackState.badges[tabId] = normalizedCount;
  if (highlight) tabFeedbackState.pendingHighlights[tabId] = true;

  if (tabFeedbackState.timers[tabId]) clearTimeout(tabFeedbackState.timers[tabId]);
  tabFeedbackState.timers[tabId] = setTimeout(() => {
    tabFeedbackState.badges[tabId] = null;
    tabFeedbackState.timers[tabId] = null;
    applyTabFeedbackUI();
  }, 1600);

  applyTabFeedbackUI();
}

function consumeTabHighlight(tabId, element) {
  if (!element || !tabFeedbackState.pendingHighlights[tabId]) return;
  tabFeedbackState.pendingHighlights[tabId] = false;
  element.classList.add('tab-target-highlight');
  setTimeout(() => element.classList.remove('tab-target-highlight'), 1800);
}

function getSelectableDateKeys() {
  const today = new Date();
  const keys = [];
  for (let i = 0; i < 7; i += 1) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    keys.push(getDateKey(d));
  }
  return keys;
}

function renderTemplate(id) {
  const template = document.getElementById(id);
  screen.replaceChildren(template.content.cloneNode(true));
  injectLanguageToggle();
  injectAccountControls();
  localizeStaticText(id);
}

function burstConfetti() {
  const colors = ['#f6b553', '#e9928b', '#8bc1cf', '#9bcf8b', '#e3cd7d'];
  const total = 20;
  for (let i = 0; i < total; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${42 + Math.random() * 16}%`;
    piece.style.top = `${30 + Math.random() * 12}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.transform = `translate(-50%, -50%) rotate(${Math.random() * 360}deg)`;
    piece.style.setProperty('--dx', `${(Math.random() - 0.5) * 220}px`);
    piece.style.setProperty('--dy', `${130 + Math.random() * 170}px`);
    piece.style.setProperty('--dr', `${(Math.random() - 0.5) * 520}deg`);
    screen.appendChild(piece);
    setTimeout(() => piece.remove(), 900);
  }
}

function serializeState() {
  return {
    schemaVersion: 4,
    catalogDishes: DISH_CATALOG,
    selectedDishIds: [...state.selectedDishIds],
    customDishes: state.customDishes,
    customIngredients: state.customIngredients,
    fridgeInventory: Object.fromEntries(state.fridgeInventory.entries()),
    ingredientFirstAdded: state.ingredientFirstAdded,
    shoppingItems: [...state.shoppingItems.values()],
    recommendationCount: state.recommendationCount,
    recommendationCursorByDate: state.recommendationCursorByDate,
    decidedDishesByDate: state.decidedDishesByDate,
    recommendationSlotsByDate: state.recommendationSlotsByDate,
    recommendationVisibleByDate: state.recommendationVisibleByDate,
    selectedRecommendationDishByDate: state.selectedRecommendationDishByDate,
    missingAddedDishesByDate: state.missingAddedDishesByDate,
    seenRecommendationCombosByDate: state.seenRecommendationCombosByDate,
    allSetCelebratedByDate: state.allSetCelebratedByDate,
    activeTab: state.activeTab,
    onboardingComplete: state.onboardingComplete,
    setupProgress: state.setupProgress,
    lastOpenedDate: state.lastOpenedDate,
    lastCookedByDate: state.lastCookedByDate,
    selectedDateKey: state.selectedDateKey
    ,
    language: state.language
  };
}

async function apiRequest(path, options = {}) {
  const headers = new Headers(options.headers || {});
  headers.set('Content-Type', 'application/json');
  if (authToken) headers.set('Authorization', `Bearer ${authToken}`);
  const response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const payload = response.status === 204 ? null : await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload?.error || 'The server could not complete this request.');
    error.status = response.status;
    throw error;
  }
  return payload;
}

function saveState() {
  if (!authToken || !remoteStateReady) return;
  clearTimeout(remoteSaveTimer);
  remoteSaveTimer = setTimeout(async () => {
    try {
      await apiRequest('/state', {
        method: 'PUT',
        body: JSON.stringify({ state: serializeState() })
      });
    } catch (error) {
      console.error('Could not save LoveFridge state:', error);
      if (error.status === 401) showAuthGate('Your session expired. Please sign in again.');
    }
  }, 250);
}

function hydrateState(data) {
  state.selectedDishIds = new Set(Array.isArray(data.selectedDishIds) ? data.selectedDishIds : []);
  state.customDishes = Array.isArray(data.customDishes)
    ? data.customDishes
        .filter((dish) => dish && typeof dish.id === 'string' && typeof dish.name === 'string' && Array.isArray(dish.ingredients))
        .map((dish) => ({
          id: dish.id,
          name: dish.name.trim(),
          ingredients: dish.ingredients.map((ingredient) => normalizeIngredient(ingredient)).filter(Boolean),
          requirements:
            dish.requirements && typeof dish.requirements === 'object'
              ? Object.fromEntries(
                  Object.entries(dish.requirements)
                    .map(([ingredient, qty]) => [normalizeIngredient(ingredient), normalizeQty(Number(qty) || 0)])
                    .filter(([ingredient, qty]) => ingredient && qty > 0)
                )
              : undefined
        }))
    : [];

  const discoveredCustomIngredients = [
    ...(Array.isArray(data.customIngredients) ? data.customIngredients : []),
    ...state.customDishes.flatMap((dish) => dish.ingredients || []),
    ...Object.keys(data.fridgeInventory && typeof data.fridgeInventory === 'object' ? data.fridgeInventory : {}),
    ...(Array.isArray(data.shoppingItems) ? data.shoppingItems.map((item) => item?.ingredient_name) : [])
  ];
  state.customIngredients = [...new Set(
    discoveredCustomIngredients
      .map((ingredient) => normalizeIngredient(ingredient))
      .filter((ingredient) => ingredient && !COMMON_INGREDIENTS.includes(ingredient))
  )].sort((a, b) => a.localeCompare(b));

  state.fridgeInventory = new Map();
  const fridgeRaw = data.fridgeInventory && typeof data.fridgeInventory === 'object' ? data.fridgeInventory : {};
  Object.entries(fridgeRaw).forEach(([ingredient, qty]) => {
    const clean = Number.isFinite(qty) ? Math.max(0, normalizeQty(qty)) : 0;
    if (clean > 0) state.fridgeInventory.set(ingredient, clean);
  });

  const firstAddedRaw = data.ingredientFirstAdded && typeof data.ingredientFirstAdded === 'object' ? data.ingredientFirstAdded : {};
  state.ingredientFirstAdded = {};
  const today = getTodayKey();
  state.fridgeInventory.forEach((_qty, ingredient) => {
    const saved = firstAddedRaw[ingredient];
    state.ingredientFirstAdded[ingredient] = typeof saved === 'string' && saved ? saved : today;
  });

  state.shoppingItems = new Map();
  const shoppingRaw = Array.isArray(data.shoppingItems) ? data.shoppingItems : [];
  shoppingRaw.forEach((item) => {
    if (!item || !item.ingredient_name) return;
    const status = item.status || (item.checked ? 'bought' : 'pending');
    if (status !== 'pending') return;
    const qty = Number.isFinite(item.qty) ? Math.max(0.25, normalizeQty(item.qty)) : 1;
    state.shoppingItems.set(item.ingredient_name, { ingredient_name: item.ingredient_name, status: 'pending', qty });
  });

  state.lastOpenedDate = typeof data.lastOpenedDate === 'string' ? data.lastOpenedDate : null;
  state.lastCookedByDate = data.lastCookedByDate && typeof data.lastCookedByDate === 'object' ? data.lastCookedByDate : {};
  state.selectedDateKey = typeof data.selectedDateKey === 'string' ? data.selectedDateKey : null;
  state.language = data.language === 'zh' ? 'zh' : 'en';
  state.activeTab = typeof data.activeTab === 'string' ? data.activeTab : 'plan';
  state.onboardingComplete = Boolean(data.onboardingComplete);
  state.recommendationCount = Number.isFinite(data.recommendationCount) ? Math.min(10, Math.max(1, Math.floor(data.recommendationCount))) : 1;
  state.recommendationCursorByDate =
    data.recommendationCursorByDate && typeof data.recommendationCursorByDate === 'object' ? data.recommendationCursorByDate : {};
  state.decidedDishesByDate = data.decidedDishesByDate && typeof data.decidedDishesByDate === 'object' ? data.decidedDishesByDate : {};
  state.recommendationSlotsByDate =
    data.recommendationSlotsByDate && typeof data.recommendationSlotsByDate === 'object' ? data.recommendationSlotsByDate : {};
  state.recommendationVisibleByDate =
    data.recommendationVisibleByDate && typeof data.recommendationVisibleByDate === 'object' ? data.recommendationVisibleByDate : {};
  state.selectedRecommendationDishByDate =
    data.selectedRecommendationDishByDate && typeof data.selectedRecommendationDishByDate === 'object'
      ? data.selectedRecommendationDishByDate
      : {};
  state.missingAddedDishesByDate =
    data.missingAddedDishesByDate && typeof data.missingAddedDishesByDate === 'object' ? data.missingAddedDishesByDate : {};
  state.seenRecommendationCombosByDate =
    data.seenRecommendationCombosByDate && typeof data.seenRecommendationCombosByDate === 'object'
      ? data.seenRecommendationCombosByDate
      : {};
  state.allSetCelebratedByDate =
    data.allSetCelebratedByDate && typeof data.allSetCelebratedByDate === 'object' ? data.allSetCelebratedByDate : {};
}

async function loadState() {
  const payload = await apiRequest('/state');
  if (payload?.state && Object.keys(payload.state).length) hydrateState(payload.state);
  remoteStateReady = true;
}

function injectAccountControls() {
  const topRow = screen.querySelector('.top-row');
  if (!topRow || topRow.querySelector('.account-controls')) return;
  const controls = document.createElement('div');
  controls.className = 'account-controls';
  const label = document.createElement('span');
  label.className = 'account-name';
  label.textContent = currentUser?.name || currentUser?.email || '';
  const logout = document.createElement('button');
  logout.type = 'button';
  logout.className = 'btn btn-ghost btn-mini';
  logout.textContent = 'Sign out';
  logout.addEventListener('click', () => {
    sessionStorage.removeItem(AUTH_TOKEN_KEY);
    authToken = '';
    currentUser = null;
    remoteStateReady = false;
    showAuthGate();
  });
  controls.append(label, logout);
  topRow.appendChild(controls);
}

function showAuthGate(message = '') {
  remoteStateReady = false;
  screen.innerHTML = `
    <div class="auth-page">
      <img class="auth-logo" src="./assets/landing-logo.png" alt="LoveFridge" />
      <div class="card auth-card">
        <div class="auth-tabs" role="tablist">
          <button class="btn btn-secondary auth-tab active" data-auth-mode="login" type="button">Sign in</button>
          <button class="btn btn-ghost auth-tab" data-auth-mode="register" type="button">Create account</button>
        </div>
        <h1 id="auth-title">Welcome back</h1>
        <p class="support">Your recipes, inventory, and plans are stored securely in LoveFridge.</p>
        <form id="auth-form">
          <label id="auth-name-wrap" hidden>Name
            <input class="text-input" name="name" autocomplete="name" minlength="2" />
          </label>
          <label>Email
            <input class="text-input" name="email" type="email" autocomplete="email" required />
          </label>
          <label>Password
            <input class="text-input" name="password" type="password" autocomplete="current-password" minlength="10" required />
          </label>
          <p id="auth-error" class="auth-error" role="alert">${message}</p>
          <button id="auth-submit" class="btn btn-primary" type="submit">Sign in</button>
        </form>
      </div>
    </div>`;

  let mode = 'login';
  const form = screen.querySelector('#auth-form');
  const error = screen.querySelector('#auth-error');
  const nameWrap = screen.querySelector('#auth-name-wrap');
  const title = screen.querySelector('#auth-title');
  const submit = screen.querySelector('#auth-submit');

  screen.querySelectorAll('[data-auth-mode]').forEach((button) => {
    button.addEventListener('click', () => {
      mode = button.dataset.authMode;
      screen.querySelectorAll('[data-auth-mode]').forEach((tab) => {
        tab.classList.toggle('active', tab === button);
        tab.classList.toggle('btn-secondary', tab === button);
        tab.classList.toggle('btn-ghost', tab !== button);
      });
      const registering = mode === 'register';
      nameWrap.hidden = !registering;
      form.elements.name.required = registering;
      form.elements.password.autocomplete = registering ? 'new-password' : 'current-password';
      title.textContent = registering ? 'Create your LoveFridge' : 'Welcome back';
      submit.textContent = registering ? 'Create account' : 'Sign in';
      error.textContent = '';
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    submit.disabled = true;
    error.textContent = '';
    const body = {
      email: form.elements.email.value,
      password: form.elements.password.value
    };
    if (mode === 'register') body.name = form.elements.name.value;
    try {
      const payload = await apiRequest(`/auth/${mode}`, { method: 'POST', body: JSON.stringify(body) });
      authToken = payload.token;
      currentUser = payload.user;
      sessionStorage.setItem(AUTH_TOKEN_KEY, authToken);
      await loadState();
      document.documentElement.lang = state.language;
      applyDayRollover();
      navigateTo(renderPromise, { pushHistory: false });
    } catch (requestError) {
      error.textContent = requestError.message;
    } finally {
      submit.disabled = false;
    }
  });
}

function injectLanguageToggle() {
  const existing = screen.querySelector('.lang-toggle');
  if (existing) existing.remove();
  const topRow = screen.querySelector('.top-row');
  if (!topRow) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'lang-toggle';
  button.textContent = t('language_toggle');
  button.setAttribute('aria-label', state.language === 'en' ? 'Switch language to Chinese' : 'Switch language to English');
  button.setAttribute('title', state.language === 'en' ? '中文' : 'English');
  button.addEventListener('click', () => {
    state.language = state.language === 'en' ? 'zh' : 'en';
    document.documentElement.lang = state.language;
    saveState();
    if (state.currentPage) navigateTo(state.currentPage, { pushHistory: false });
  });
  topRow.insertAdjacentElement('afterbegin', button);
}

function localizeStaticText(templateId) {
  if (templateId === 'promise-template') {
    const lines = screen.querySelectorAll('.hero-title-line');
    if (lines[0]) lines[0].textContent = t('landing_line_1');
    if (lines[1]) lines[1].textContent = t('landing_line_2');
    const startBtn = screen.querySelector('[data-action="start"]');
    if (startBtn) startBtn.textContent = t('get_started');
    return;
  }

  const step = screen.querySelector('.step');
  if (step && templateId === 'dishes-template') step.textContent = t('step_1_of_2');
  if (step && templateId === 'fridge-template') step.textContent = t('step_2_of_2');

  if (templateId === 'dishes-template') {
    const title = screen.querySelector('h2');
    if (title) title.innerHTML = `<span class="title-emoji-icon" aria-hidden="true">📖</span> ${t('home_dish_library').replace(/^🏠\s*/, '')}`;
    const addBtn = screen.querySelector('[data-action="toggle-dish-builder"]');
    if (addBtn) addBtn.textContent = t('add');
    const builderTitle = screen.querySelector('#dish-builder h3');
    if (builderTitle) builderTitle.textContent = t('add_dish');
    const nameInput = screen.querySelector('#dish-name-input');
    if (nameInput) nameInput.placeholder = t('dish_name_placeholder');
    const addIngBtn = screen.querySelector('[data-action="add-dish-ingredient"]');
    if (addIngBtn) addIngBtn.textContent = t('add_ingredients');
    const saveDishBtn = screen.querySelector('[data-action="save-dish"]');
    if (saveDishBtn) saveDishBtn.textContent = t('save_dish');
    const cancelBtn = screen.querySelector('[data-action="cancel-dish"]');
    if (cancelBtn) cancelBtn.textContent = t('cancel');
    const nextBtn = screen.querySelector('[data-action="to-fridge"]');
    if (nextBtn) nextBtn.textContent = t('save_and_next');
  }

  if (templateId === 'fridge-template') {
    const title = screen.querySelector('h2');
    if (title) title.innerHTML = `<img class="title-fridge-icon" src="./assets/moms-fridge-top-icon-cutout.png" alt="" /> ${t('fridge_inventory_title')}`;
    const addBtn = screen.querySelector('[data-action="toggle-add-ingredient-onboarding"]');
    if (addBtn) addBtn.textContent = t('add');
    const nextBtn = screen.querySelector('[data-action="to-home"]');
    if (nextBtn) nextBtn.textContent = t('save_and_next');
  }

  if (templateId === 'home-template') {
    const homeTitle = screen.querySelector('#home-title');
    if (homeTitle) homeTitle.innerHTML = `<span class="title-emoji-icon" aria-hidden="true">🥘</span> ${t('what_to_cook_title').replace(/^🥘\s*/, '')}`;
    const label = screen.querySelector('label[for="recommendation-count"]');
    if (label) label.textContent = t('number_of_dishes');
    const recBtn = screen.querySelector('[data-action="recommend"]');
    if (recBtn) recBtn.textContent = t('inspire_me');
    const anotherBtn = screen.querySelector('[data-action="another"]');
    if (anotherBtn) anotherBtn.textContent = t('suggest_another');
    const done = screen.querySelector('#cook-done-message');
    if (done) done.textContent = t('done_today');
    const recTitle = screen.querySelector('[data-action="toggle-recommendation-card"] span');
    if (recTitle) recTitle.textContent = t('recommended_dishes');
    const haveTitle = screen.querySelector('#have-list')?.closest('div')?.querySelector('h3');
    if (haveTitle) haveTitle.textContent = t('you_have');
    const missingTitle = screen.querySelector('#missing-list')?.closest('div')?.querySelector('h3');
    if (missingTitle) missingTitle.textContent = t('missing_ingredients');
    const addMissingBtn = screen.querySelector('[data-action="add-missing-all"]');
    if (addMissingBtn) addMissingBtn.textContent = t('add_missing_to_list');
    const cookBtn = screen.querySelector('[data-action="cook-selected"]');
    if (cookBtn) cookBtn.textContent = t('cook_this');
    const startOverBtn = screen.querySelector('[data-action="start-over"]');
    if (startOverBtn) {
      startOverBtn.setAttribute('aria-label', t('start_over'));
      startOverBtn.setAttribute('title', t('start_over'));
    }
  }
}

function applyDayRollover() {
  const today = getTodayKey();
  state.lastOpenedDate = today;

  const validDateKeys = new Set(getSelectableDateKeys());
  if (!state.selectedDateKey || !validDateKeys.has(state.selectedDateKey)) {
    state.selectedDateKey = today;
  }

  if (hasReturningData() && !state.onboardingComplete) {
    state.setupProgress = {
      recipe: true,
      inventory: true
    };
    state.onboardingComplete = true;
  }

  saveState();
}

function hasReturningData() {
  return state.selectedDishIds.size > 0 || state.fridgeInventory.size > 0 || state.shoppingItems.size > 0;
}

function isRecipeSetupComplete() {
  return Boolean(state.setupProgress.recipe);
}

function isInventorySetupComplete() {
  return Boolean(state.setupProgress.inventory);
}

function isSetupComplete() {
  return state.onboardingComplete || (isRecipeSetupComplete() && isInventorySetupComplete());
}

function getFirstIncompleteTab() {
  if (!isRecipeSetupComplete()) return 'recipe';
  if (!isInventorySetupComplete()) return 'inventory';
  return 'plan';
}

function markOnboardingCompleteIfReady() {
  if (isRecipeSetupComplete() && isInventorySetupComplete()) {
    state.onboardingComplete = true;
  }
}

function tabToRenderer(tab) {
  switch (tab) {
    case 'recipe':
      return renderDishLibrary;
    case 'inventory':
      return renderFridgeInventory;
    case 'shopping':
      return renderShoppingPage;
    case 'plan':
    default:
      return renderHome;
  }
}

function navigateToTab(tab, options = {}) {
  const targetTab = tab || 'plan';
  if (!isSetupComplete()) {
    const firstIncomplete = getFirstIncompleteTab();
    const allowedTabs = new Set(['recipe']);
    if (isRecipeSetupComplete()) allowedTabs.add('inventory');
    if (isSetupComplete()) {
      allowedTabs.add('plan');
      allowedTabs.add('shopping');
    }
    state.activeTab = allowedTabs.has(targetTab) ? targetTab : firstIncomplete;
  } else {
    state.activeTab = targetTab;
  }
  saveState();
  navigateTo(tabToRenderer(state.activeTab), options);
}

function injectTabBar(activeTab) {
  const wrapper = screen.firstElementChild;
  if (!wrapper) return;
  const existing = wrapper.querySelector('.tab-bar');
  if (existing) existing.remove();

  const nav = document.createElement('nav');
  nav.className = 'tab-bar';
  const tabs = [
    { id: 'recipe', label: t('recipe_tab'), icon: '📖' },
    { id: 'inventory', label: t('inventory_tab'), icon: 'fridge' },
    { id: 'plan', label: t('plan_tab'), icon: '🥘' },
    { id: 'shopping', label: t('shopping_tab'), icon: '🛍️' }
  ];
  const firstIncomplete = getFirstIncompleteTab();

  tabs.forEach((tab) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `tab-link${tab.id === activeTab ? ' active' : ''}`;
    button.dataset.tab = tab.id;
    button.setAttribute('aria-label', tab.label);
    button.setAttribute('title', tab.label);

    if (tab.icon === 'fridge') {
      const icon = document.createElement('img');
      icon.className = 'tab-link-icon tab-link-icon-image';
      icon.src = './assets/moms-fridge-top-icon-cutout.png';
      icon.alt = '';
      button.appendChild(icon);
    } else {
      const icon = document.createElement('span');
      icon.className = 'tab-link-icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = tab.icon;
      button.appendChild(icon);
    }

    const label = document.createElement('span');
    label.className = 'tab-link-label';
    label.textContent = tab.label;
    button.appendChild(label);

    const locked = !isSetupComplete() && (
      (tab.id === 'inventory' && !isRecipeSetupComplete()) ||
      ((tab.id === 'plan' || tab.id === 'shopping') && !isSetupComplete())
    );
    button.disabled = locked;
    if (locked) button.title = firstIncomplete;
    button.addEventListener('click', () => navigateToTab(tab.id));
    nav.appendChild(button);
  });

  wrapper.appendChild(nav);
  applyTabFeedbackUI();
}

function finalizeTabPage(activeTab, { hideBack = true } = {}) {
  state.activeTab = activeTab;
  saveState();
  injectTabBar(activeTab);
  if (hideBack) {
    const backButton = screen.querySelector('[data-action="back"]');
    if (backButton) backButton.hidden = true;
  }
}

function navigateTo(renderer, options = {}) {
  const { pushHistory = true } = options;
  if (state.splashTimer) {
    clearTimeout(state.splashTimer);
    state.splashTimer = null;
  }
  if (pushHistory && state.currentPage) state.history.push(state.currentPage);
  state.currentPage = renderer;
  renderer();
}

function goBack() {
  const previous = state.history.pop();
  if (!previous) return;
  state.currentPage = previous;
  previous();
}

function resetFlow() {
  state.shoppingItems.clear();
  state.recommendationIndex = 0;
  state.recommendationCursorByDate = {};
  state.decidedDishesByDate = {};
  state.recommendationSlotsByDate = {};
  state.recommendationVisibleByDate = {};
  state.selectedRecommendationDishByDate = {};
  state.missingAddedDishesByDate = {};
  state.seenRecommendationCombosByDate = {};
  state.allSetCelebratedByDate = {};
  state.currentRecommendation = null;
  state.history = [];
  state.lastCookedByDate = {};
  state.lastOpenedDate = getTodayKey();
  state.selectedDateKey = getTodayKey();
  state.onboardingComplete = false;
  state.setupProgress = {
    recipe: false,
    inventory: false
  };
  state.activeTab = 'recipe';
  saveState();
  navigateTo(renderPromise, { pushHistory: false });
}

function setupBackButton() {
  const backButton = screen.querySelector('[data-action="back"]');
  if (!backButton) return;
  backButton.textContent = '←';
  backButton.setAttribute('aria-label', t('back'));
  backButton.setAttribute('title', t('back'));
  backButton.disabled = state.history.length === 0;
  backButton.addEventListener('click', goBack);
}

function normalizeIngredient(value) {
  return INGREDIENT_ALIAS[value] || value;
}

function normalizeQty(value) {
  return Math.round(value * 100) / 100;
}

function parseQuantityInput(raw) {
  const text = String(raw || '').trim();
  if (!text) return null;

  if (text.includes('/')) {
    const [a, b] = text.split('/').map((part) => part.trim());
    const numerator = Number(a);
    const denominator = Number(b);
    if (!Number.isFinite(numerator) || !Number.isFinite(denominator) || denominator === 0) return null;
    const value = numerator / denominator;
    return value > 0 ? normalizeQty(value) : null;
  }

  const parsed = Number(text);
  if (!Number.isFinite(parsed) || parsed <= 0) return null;
  return normalizeQty(parsed);
}

function formatQuantity(value) {
  const qty = normalizeQty(Number(value) || 0);
  if (Math.abs(qty - 0.25) < 0.001) return '1/4';
  if (Math.abs(qty - 0.5) < 0.001) return '1/2';
  if (Math.abs(qty - 0.75) < 0.001) return '3/4';
  if (Number.isInteger(qty)) return String(qty);

  const integer = Math.floor(qty);
  const fractional = normalizeQty(qty - integer);
  if (Math.abs(fractional - 0.25) < 0.001) return integer > 0 ? `${integer} 1/4` : '1/4';
  if (Math.abs(fractional - 0.5) < 0.001) return integer > 0 ? `${integer} 1/2` : '1/2';
  if (Math.abs(fractional - 0.75) < 0.001) return integer > 0 ? `${integer} 3/4` : '3/4';
  return String(qty);
}

const QTY_OPTIONS = ['1/4', '1', '2', '3', '4', '5', '6'];

function getIngredientCatalog() {
  return [...new Set([...COMMON_INGREDIENTS, ...state.customIngredients])]
    .sort((a, b) => ingredientLabel(a).localeCompare(ingredientLabel(b), currentLocale()));
}

function renderIngredientMultiPicker(container) {
  if (!container) return;
  container.replaceChildren();

  const createRow = document.createElement('div');
  createRow.className = 'ingredient-create-row';
  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'text-input ingredient-name-input';
  input.placeholder = state.language === 'zh' ? '新食材名称' : 'New ingredient name';
  input.maxLength = 100;
  const addButton = document.createElement('button');
  addButton.type = 'button';
  addButton.className = 'btn btn-secondary btn-mini';
  addButton.textContent = state.language === 'zh' ? '添加食材' : 'Add ingredient';
  createRow.append(input, addButton);
  container.appendChild(createRow);

  function addCustomIngredient() {
    const ingredient = normalizeIngredient(input.value);
    if (!ingredient) return;
    const selections = new Map(getIngredientMultiSelection(container).map((item) => [item.ingredient, item.qty]));
    if (!COMMON_INGREDIENTS.includes(ingredient) && !state.customIngredients.includes(ingredient)) {
      state.customIngredients.push(ingredient);
      state.customIngredients.sort((a, b) => a.localeCompare(b));
    }
    selections.set(ingredient, selections.get(ingredient) || 1);
    saveState();
    renderIngredientMultiPicker(container);
    container.querySelectorAll('.ingredient-pick-row').forEach((row) => {
      const check = row.querySelector('.ingredient-pick-check');
      const qty = row.querySelector('.ingredient-pick-qty');
      if (!selections.has(check?.value)) return;
      check.checked = true;
      qty.disabled = false;
      qty.value = formatQuantity(selections.get(check.value));
    });
  }

  addButton.addEventListener('click', addCustomIngredient);
  input.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    addCustomIngredient();
  });

  getIngredientCatalog().forEach((ingredient) => {
    const row = document.createElement('label');
    row.className = 'ingredient-pick-row';

    const check = document.createElement('input');
    check.type = 'checkbox';
    check.className = 'ingredient-pick-check';
    check.value = ingredient;

    const name = document.createElement('span');
    name.className = 'ingredient-pick-name';
    name.textContent = ingredientLabel(ingredient);

    const qty = document.createElement('select');
    qty.className = 'input-select qty-select ingredient-pick-qty';
    QTY_OPTIONS.forEach((value) => {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = value;
      if (value === '1') option.selected = true;
      qty.appendChild(option);
    });
    qty.disabled = true;

    check.addEventListener('change', () => {
      qty.disabled = !check.checked;
    });

    row.append(check, name, qty);
    container.appendChild(row);
  });
}

function getIngredientMultiSelection(container) {
  if (!container) return [];
  const output = [];
  container.querySelectorAll('.ingredient-pick-row').forEach((row) => {
    const check = row.querySelector('.ingredient-pick-check');
    const qty = row.querySelector('.ingredient-pick-qty');
    if (!(check instanceof HTMLInputElement) || !(qty instanceof HTMLSelectElement)) return;
    if (!check.checked) return;
    const ingredient = normalizeIngredient(check.value);
    const parsedQty = parseQuantityInput(qty.value);
    if (!ingredient || !parsedQty) return;
    output.push({ ingredient, qty: parsedQty });
  });
  return output;
}

function clearIngredientMultiSelection(container) {
  if (!container) return;
  container.querySelectorAll('.ingredient-pick-row').forEach((row) => {
    const check = row.querySelector('.ingredient-pick-check');
    const qty = row.querySelector('.ingredient-pick-qty');
    if (check instanceof HTMLInputElement) check.checked = false;
    if (qty instanceof HTMLSelectElement) {
      qty.value = '1';
      qty.disabled = true;
    }
  });
}

function decorateRemoveButton(button) {
  if (!button) return;
  button.classList.add('remove-icon-btn');
  button.textContent = '✕';
  button.setAttribute('aria-label', t('remove'));
  button.setAttribute('title', t('remove'));
}

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const raw = String(reader.result || '');
      const base64 = raw.includes(',') ? raw.split(',')[1] : raw;
      resolve(base64);
    };
    reader.onerror = () => reject(new Error('file_read_failed'));
    reader.readAsDataURL(file);
  });
}

async function readImageAsOptimizedBase64(file, { maxSide = 960, quality = 0.72 } = {}) {
  try {
    const objectUrl = URL.createObjectURL(file);
    try {
      const image = await new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error('image_load_failed'));
        img.src = objectUrl;
      });

      const width = image.naturalWidth || image.width || 1;
      const height = image.naturalHeight || image.height || 1;
      const scale = Math.min(1, maxSide / Math.max(width, height));
      const targetWidth = Math.max(1, Math.round(width * scale));
      const targetHeight = Math.max(1, Math.round(height * scale));

      const canvas = document.createElement('canvas');
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('canvas_context_failed');
      ctx.drawImage(image, 0, 0, targetWidth, targetHeight);

      const dataUrl = canvas.toDataURL('image/jpeg', quality);
      const base64 = dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl;
      return base64;
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  } catch {
    return readFileAsBase64(file);
  }
}

async function ensureScannableImageFile(file) {
  const type = String(file?.type || '').toLowerCase();
  const name = String(file?.name || '').toLowerCase();
  const isHeic = type.includes('heic') || type.includes('heif') || name.endsWith('.heic') || name.endsWith('.heif');
  if (!isHeic) return file;

  try {
    const converter = window?.heic2any;
    if (typeof converter !== 'function') throw new Error('heic_converter_missing');
    const converted = await converter({
      blob: file,
      toType: 'image/jpeg',
      quality: 0.92
    });
    const blob = Array.isArray(converted) ? converted[0] : converted;
    if (!(blob instanceof Blob)) throw new Error('heic_convert_failed');
    const jpgName = file.name.replace(/\.(heic|heif)$/i, '.jpg');
    return new File([blob], jpgName || 'upload.jpg', { type: 'image/jpeg' });
  } catch {
    throw new Error('heic_convert_failed');
  }
}

function extractJsonObject(text) {
  if (!text) return null;
  const trimmed = String(text).trim();
  try {
    return JSON.parse(trimmed);
  } catch {
    const start = trimmed.indexOf('{');
    const end = trimmed.lastIndexOf('}');
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(trimmed.slice(start, end + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
}

async function detectFridgeItemsWithVisionAPI(imageBase64) {
  const payloadBody = JSON.stringify({
    imageBase64,
    ingredients: getIngredientCatalog()
  });
  const endpoints = ['/.netlify/functions/scan-fridge'];
  if (window?.location?.origin) {
    endpoints.push(`${window.location.origin}/.netlify/functions/scan-fridge`);
  }

  let lastStatus = 0;
  let lastErrCode = '';
  let lastDetails = '';
  let data = null;

  for (const endpoint of endpoints) {
    const resp = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payloadBody
    });

    if (resp.ok) {
      data = await resp.json();
      break;
    }

    lastStatus = resp.status;
    let errCode = '';
    try {
      const errorPayload = await resp.json();
      errCode = String(errorPayload?.error || '');
      lastDetails = String(errorPayload?.details || '');
    } catch {
      errCode = '';
      lastDetails = '';
    }
    lastErrCode = errCode;

    // Try next endpoint when function path routing is quirky.
    if (resp.status === 404) continue;

    if (errCode === 'missing_huggingface_api_token' || errCode === 'missing_google_vision_api_key') throw new Error('scan_missing_hf_token');
    if (errCode || lastDetails) throw new Error(`scan_backend_${errCode}__${lastDetails}`);
    throw new Error(`scan_http_${resp.status}`);
  }

  if (!data) {
    if (lastStatus === 404) throw new Error('scan_functions_missing');
    if (lastErrCode === 'missing_huggingface_api_token' || lastErrCode === 'missing_google_vision_api_key') throw new Error('scan_missing_hf_token');
    if (lastErrCode || lastDetails) throw new Error(`scan_backend_${lastErrCode}__${lastDetails}`);
    throw new Error(`scan_http_${lastStatus || 0}`);
  }

  const rawItems = Array.isArray(data?.items) ? data.items : [];
  const picked = new Set();
  rawItems.forEach((item) => {
    const ingredientRaw =
      typeof item === 'string'
        ? item
        : (item && typeof item === 'object'
            ? (item.ingredient || item.name || item.item || item.label || '')
            : '');
    const ingredient = normalizeIngredient(String(ingredientRaw || '').trim().toLowerCase());
    if (!ingredient || !getIngredientCatalog().includes(ingredient)) return;
    picked.add(ingredient);
  });

  return [...picked]
    .sort((a, b) => a.localeCompare(b))
    .map((ingredient) => ({ ingredient, qty: 1, include: true }));
}

function ingredientLabel(name) {
  return state.language === 'zh' ? INGREDIENT_ZH[name] || name : name;
}

function dishLabel(name) {
  return `${DISH_ICONS[name] || '🍽️'} ${name}`;
}

function dishNameLabel(name) {
  if (state.language === 'zh') return DISH_ZH[name] || name;
  return name;
}

function addToFridge(ingredientName, qty = 1) {
  if (!state.ingredientFirstAdded[ingredientName]) {
    state.ingredientFirstAdded[ingredientName] = getTodayKey();
  }
  const current = state.fridgeInventory.get(ingredientName) || 0;
  const next = normalizeQty(current + qty);
  if (next > 0) state.fridgeInventory.set(ingredientName, next);
}

function consumeFromFridge(ingredientName, qty = 1) {
  const current = state.fridgeInventory.get(ingredientName) || 0;
  const next = normalizeQty(Math.max(0, current - qty));
  if (next <= 0) {
    state.fridgeInventory.delete(ingredientName);
    delete state.ingredientFirstAdded[ingredientName];
  }
  else state.fridgeInventory.set(ingredientName, next);
}

function upsertShoppingItems(ingredientNames) {
  ingredientNames.forEach((entry) => {
    const ingredient_name = typeof entry === 'string' ? entry : entry.ingredient_name;
    const qtyToAdd = typeof entry === 'string' ? 1 : Math.max(0.25, normalizeQty(Number(entry.qty) || 1));
    if (!ingredient_name) return;
    const existing = state.shoppingItems.get(ingredient_name);
    if (!existing) {
      state.shoppingItems.set(ingredient_name, { ingredient_name, status: 'pending', qty: qtyToAdd });
      return;
    }
    existing.qty = normalizeQty(Math.max(0.25, (existing.qty || 0) + qtyToAdd));
    state.shoppingItems.set(ingredient_name, existing);
  });
  saveState();
}

function getAllDishes() {
  return [...DISH_CATALOG, ...state.customDishes];
}

function getSelectedDishes() {
  return getAllDishes().filter((dish) => state.selectedDishIds.has(dish.id));
}

function getDishById(dishId) {
  return getAllDishes().find((dish) => dish.id === dishId) || null;
}

function getDecidedDishIdsForDate(dateKey) {
  const raw = state.decidedDishesByDate[dateKey];
  return Array.isArray(raw) ? raw.filter(Boolean) : [];
}

function setDecidedDishIdsForDate(dateKey, dishIds) {
  state.decidedDishesByDate[dateKey] = [...new Set(dishIds)];
}

function getExcludedDishIdsForSelectedDate() {
  const previousKey = getPreviousDateKey(state.selectedDateKey);
  const previousDecided = getDecidedDishIdsForDate(previousKey);
  if (previousDecided.length) return new Set(previousDecided);
  const single = state.lastCookedByDate[previousKey];
  return single ? new Set([single]) : new Set();
}

function getIngredientAgeDays(ingredient) {
  const firstAdded = state.ingredientFirstAdded[ingredient];
  if (!firstAdded) return 0;
  const today = dateFromKey(getTodayKey());
  const firstDate = dateFromKey(firstAdded);
  if (Number.isNaN(today.getTime()) || Number.isNaN(firstDate.getTime())) return 0;
  const diffMs = today.getTime() - firstDate.getTime();
  return Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
}

function getDishRequirementEntries(dish) {
  if (dish.requirements && typeof dish.requirements === 'object') {
    return new Map(
      Object.entries(dish.requirements)
        .map(([ingredient, qty]) => [normalizeIngredient(ingredient), normalizeQty(Number(qty) || 0)])
        .filter(([ingredient, qty]) => ingredient && qty > 0)
    );
  }

  const required = new Map();
  dish.ingredients.forEach((ingredient) => {
    required.set(ingredient, normalizeQty((required.get(ingredient) || 0) + 1));
  });
  return required;
}

function dishHasProtein(dish) {
  const requirements = getDishRequirementEntries(dish);
  for (const ingredient of requirements.keys()) {
    if (PROTEIN_INGREDIENTS.has(ingredient)) return true;
  }
  return false;
}

const NON_CORE_INGREDIENTS = new Set([
  'garlic',
  'ginger',
  'onion',
  'green onion',
  'milk',
  'rice',
  'cheese'
]);

function getDishCoreIngredients(dish) {
  const entries = [...getDishRequirementEntries(dish).entries()]
    .filter(([ingredient]) => ingredient && !NON_CORE_INGREDIENTS.has(ingredient))
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

  if (!entries.length) return new Set();

  const proteinEntries = entries.filter(([ingredient, qty]) => PROTEIN_INGREDIENTS.has(ingredient) && qty >= 0.5);
  if (proteinEntries.length) {
    const maxQty = proteinEntries[0][1];
    return new Set(proteinEntries.filter(([, qty]) => qty === maxQty).map(([ingredient]) => ingredient));
  }

  const majorEntries = entries.filter(([, qty]) => qty >= 0.5);
  if (majorEntries.length) return new Set(majorEntries.map(([ingredient]) => ingredient));

  return new Set(entries.slice(0, 1).map(([ingredient]) => ingredient));
}

function hasCoreIngredientConflict(candidateId, chosenIds) {
  const candidateDish = getDishById(candidateId);
  if (!candidateDish) return false;
  const candidateCore = getDishCoreIngredients(candidateDish);
  if (!candidateCore.size) return false;

  return chosenIds.some((chosenId) => {
    const chosenDish = getDishById(chosenId);
    if (!chosenDish) return false;
    const chosenCore = getDishCoreIngredients(chosenDish);
    for (const ingredient of candidateCore) {
      if (chosenCore.has(ingredient)) return true;
    }
    return false;
  });
}

function scoreDish(dish) {
  const have = [];
  const missing = [];
  const missingRaw = [];
  let matchedCount = 0;
  let staleUseScore = 0;
  let maxAgeUsed = 0;

  const requiredCounts = getDishRequirementEntries(dish);
  const missingItems = [];

  requiredCounts.forEach((requiredQty, ingredient) => {
    const available = state.fridgeInventory.get(ingredient) || 0;
    const usedQty = normalizeQty(Math.min(available, requiredQty));
    const missingQty = normalizeQty(Math.max(0, requiredQty - available));

    if (usedQty > 0) {
      const ageDays = getIngredientAgeDays(ingredient);
      have.push(`${ingredientLabel(ingredient)} x${formatQuantity(usedQty)}`);
      matchedCount += usedQty;
      staleUseScore += ageDays * usedQty;
      maxAgeUsed = Math.max(maxAgeUsed, ageDays);
    }

    if (missingQty > 0) {
      missing.push(`${ingredientLabel(ingredient)} x${formatQuantity(missingQty)}`);
      missingItems.push({ ingredient_name: ingredient, qty: missingQty });
      const rounded = Math.max(1, Math.ceil(missingQty));
      for (let i = 0; i < rounded; i += 1) missingRaw.push(ingredient);
    }
  });

  return {
    dish,
    have,
    missing,
    missingRaw,
    missingItems,
    haveCount: matchedCount,
    missingCount: missingRaw.length,
    staleUseScore,
    maxAgeUsed,
    score: matchedCount,
    canCook: missingRaw.length === 0
  };
}

function getRankedRecommendations() {
  const selected = getSelectedDishes();
  if (!selected.length) return [];

  const excludedDishIds = getExcludedDishIdsForSelectedDate();
  const candidates = selected.filter((dish) => !excludedDishIds.has(dish.id));
  if (!candidates.length) return [];

  return candidates
    .map(scoreDish)
    .sort((a, b) => {
      if (a.canCook !== b.canCook) return Number(b.canCook) - Number(a.canCook);
      if (a.missingCount !== b.missingCount) return a.missingCount - b.missingCount;
      if (b.staleUseScore !== a.staleUseScore) return b.staleUseScore - a.staleUseScore;
      if (b.maxAgeUsed !== a.maxAgeUsed) return b.maxAgeUsed - a.maxAgeUsed;
      if (b.haveCount !== a.haveCount) return b.haveCount - a.haveCount;
      return a.dish.name.localeCompare(b.dish.name);
    });
}

function getRecommendationWindow(ranked, startIndex, count) {
  if (!ranked.length || count <= 0) return [];
  const output = [];
  for (let i = 0; i < Math.min(count, ranked.length); i += 1) {
    output.push(ranked[(startIndex + i) % ranked.length]);
  }
  return output;
}

function aggregateMissingItemsFromBatch(batch) {
  const totals = new Map();
  batch.forEach((item) => {
    const source =
      Array.isArray(item.missingItems) && item.missingItems.length
        ? item.missingItems
        : (item.missingRaw || []).map((ingredient_name) => ({ ingredient_name, qty: 1 }));

    source.forEach(({ ingredient_name, qty }) => {
      if (!ingredient_name) return;
      const next = normalizeQty((totals.get(ingredient_name) || 0) + (Number(qty) || 0));
      if (next > 0) totals.set(ingredient_name, next);
    });
  });

  return [...totals.entries()].map(([ingredient_name, qty]) => ({ ingredient_name, qty }));
}

function renderRecommendation(recommendationBatch = [], options = {}) {
  const {
    decidedDishIds = new Set(),
    selectedDishId = null,
    onSelectDish = null,
    missingAddedDishIds = new Set()
  } = options;
  const card = screen.querySelector('#recommendation-card');
  const recommendedDish = screen.querySelector('#recommended-dish');
  const scoreText = screen.querySelector('#match-score');
  const recommendationList = screen.querySelector('#recommendation-list');
  const haveList = screen.querySelector('#have-list');
  const missingList = screen.querySelector('#missing-list');
  const addMissingAllButton = screen.querySelector('[data-action="add-missing-all"]');
  const cookSelectedButton = screen.querySelector('[data-action="cook-selected"]');
  const haveSection = haveList.closest('div');
  const missingSection = missingList.closest('div');
  const recommendationActions = addMissingAllButton ? addMissingAllButton.closest('.actions-row') : null;
  if (recommendedDish) {
    recommendedDish.textContent = '';
    recommendedDish.hidden = true;
  }

  card.hidden = false;
  recommendationList.replaceChildren();
  haveList.replaceChildren();
  missingList.replaceChildren();

  if (!recommendationBatch.length) {
    state.currentRecommendation = null;
    scoreText.textContent = '';
    if (haveSection) haveSection.hidden = true;
    if (missingSection) missingSection.hidden = true;
    if (recommendationActions) recommendationActions.hidden = true;
    return;
  }

  recommendationBatch.forEach((item, idx) => {
    const li = document.createElement('li');
    const row = document.createElement('div');
    row.className = 'fridge-row';
    row.classList.add('recommendation-row');
    if (item.dish.id === selectedDishId) row.classList.add('active-dish-row');
    const text = document.createElement('span');
    const prefix = t('dish_n', { n: idx + 1 });
    const status = item.canCook ? t('ready_now') : t('missing_n', { count: item.missingCount });
    text.textContent = `${prefix}: ${dishNameLabel(item.dish.name)} • ${status}`;

    if (decidedDishIds.has(item.dish.id)) {
      const cooked = document.createElement('button');
      cooked.type = 'button';
      cooked.className = 'btn btn-ghost btn-mini';
      cooked.textContent = t('cooked');
      cooked.disabled = true;
      row.append(text, cooked);
    } else {
      row.append(text);
    }

    row.addEventListener('click', () => {
      if (typeof onSelectDish === 'function') onSelectDish(item);
    });

    li.appendChild(row);
    recommendationList.appendChild(li);
  });

  const selected = recommendationBatch.find((item) => item.dish.id === selectedDishId) || null;
  state.currentRecommendation = selected;
  scoreText.textContent = t('select_dish_hint');

  if (!selected) {
    if (haveSection) haveSection.hidden = true;
    if (missingSection) missingSection.hidden = true;
    if (recommendationActions) recommendationActions.hidden = true;
    return;
  }

  const selectedIsDecided = decidedDishIds.has(selected.dish.id);
  if (haveSection) haveSection.hidden = false;
  if (missingSection) missingSection.hidden = false;
  if (recommendationActions) recommendationActions.hidden = selectedIsDecided;


  if (!selected.have.length) {
    const li = document.createElement('li');
    li.textContent = t('none_yet');
    haveList.appendChild(li);
  } else {
    selected.have.forEach((label) => {
      const li = document.createElement('li');
      li.textContent = label;
      haveList.appendChild(li);
    });
  }

  const missingAlreadyAdded = missingAddedDishIds.has(selected.dish.id);
  if (!selected.missingItems.length || missingAlreadyAdded) {
    const li = document.createElement('li');
    li.textContent = missingAlreadyAdded ? t('added_to_shopping') : t('nothing_missing');
    missingList.appendChild(li);
  } else {
    selected.missingItems.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = `${ingredientLabel(item.ingredient_name)} x${formatQuantity(item.qty)}`;
      missingList.appendChild(li);
    });
  }
}

function renderPromise() {
  renderTemplate('promise-template');
  setupBackButton();
  screen.classList.remove('is-exiting');

  if (state.splashTimer) {
    clearTimeout(state.splashTimer);
    state.splashTimer = null;
  }

  const nextTab = isSetupComplete() || hasReturningData() ? 'plan' : getFirstIncompleteTab();

  const exitSplash = () => {
    if (state.splashTimer) {
      clearTimeout(state.splashTimer);
      state.splashTimer = null;
    }
    screen.classList.add('is-exiting');
    window.setTimeout(() => {
      screen.classList.remove('is-exiting');
      navigateToTab(nextTab, { pushHistory: false });
    }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 380);
  };

  state.splashTimer = window.setTimeout(exitSplash, 2200);
}

function renderShoppingPage() {
  screen.innerHTML = `
    <div>
      <div class="top-row top-row-brand-only">
        <div class="brand-right">
          <img class="top-brand-wordmark" src="./assets/landing-logo.png" alt="Love Fridge logo" />
          <img class="top-brand-icon" src="./assets/moms-fridge-top-icon-cutout.png" alt="Fridge icon" />
        </div>
      </div>
      <h2>${t('shopping_list')}</h2>
      <div class="card shopping-card shopping-tab-card expanded">
        <div id="shopping-tab-details">
          <p class="support">${t('mark_bought_hint')}</p>
          <ul id="shopping-tab-list" class="list checklist"></ul>
          <div class="shopping-add-footer">
            <button data-action="toggle-add-shopping-tab-item" class="btn btn-secondary btn-mini" type="button">${t('add')}</button>
            <div id="shopping-tab-picker-wrap" class="fridge-add-row" hidden>
              <div id="shopping-tab-picker" class="ingredient-multi-list"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  injectLanguageToggle();
  finalizeTabPage('shopping');

  const pageRoot = screen.firstElementChild;
  const shoppingCard = screen.querySelector('.shopping-tab-card');
  const shoppingList = screen.querySelector('#shopping-tab-list');
  const shoppingPickerWrap = screen.querySelector('#shopping-tab-picker-wrap');
  const shoppingPicker = screen.querySelector('#shopping-tab-picker');
  const toggleAddShoppingButton = screen.querySelector('[data-action="toggle-add-shopping-tab-item"]');

  function updateShoppingAddButton() {
    if (!toggleAddShoppingButton) return;
    toggleAddShoppingButton.textContent = shoppingPickerWrap.hidden ? t('add') : t('done');
  }

  function renderShoppingList() {
    shoppingList.replaceChildren();
    const items = [...state.shoppingItems.values()].filter((item) => item.status === 'pending');

    if (!items.length) {
      const li = document.createElement('li');
      li.textContent = t('no_missing_ingredients_yet');
      shoppingList.appendChild(li);
      return;
    }

    items
      .sort((a, b) => a.ingredient_name.localeCompare(b.ingredient_name))
      .forEach((item) => {
        const li = document.createElement('li');
        const row = document.createElement('div');
        row.className = 'fridge-row';

        const label = document.createElement('span');
        label.className = 'shopping-item-label';
        const qty = Number.isFinite(item.qty) ? Math.max(0.25, normalizeQty(item.qty)) : 1;
        label.textContent = `${ingredientLabel(item.ingredient_name)} x${formatQuantity(qty)}`;

        const minus = document.createElement('button');
        minus.type = 'button';
        minus.className = 'btn btn-ghost btn-mini';
        minus.textContent = '-';
        minus.addEventListener('click', () => {
          const nextQty = qty - 1;
          if (nextQty <= 0) {
            state.shoppingItems.delete(item.ingredient_name);
          } else {
            state.shoppingItems.set(item.ingredient_name, { ...item, qty: normalizeQty(nextQty) });
          }
          saveState();
          renderShoppingList();
        });

        const plus = document.createElement('button');
        plus.type = 'button';
        plus.className = 'btn btn-ghost btn-mini';
        plus.textContent = '+';
        plus.addEventListener('click', () => {
          state.shoppingItems.set(item.ingredient_name, { ...item, qty: normalizeQty(qty + 1) });
          saveState();
          renderShoppingList();
        });

        const bought = document.createElement('button');
        bought.type = 'button';
        bought.className = 'btn btn-secondary btn-mini';
        bought.textContent = t('mark_bought');
        bought.addEventListener('click', () => {
          addToFridge(item.ingredient_name, qty);
          state.shoppingItems.delete(item.ingredient_name);
          saveState();
          renderShoppingList();
          triggerTabFeedback('inventory', qty);
        });

        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'btn btn-ghost btn-mini';
        decorateRemoveButton(remove);
        remove.addEventListener('click', () => {
          state.shoppingItems.delete(item.ingredient_name);
          saveState();
          renderShoppingList();
        });

        const actions = document.createElement('div');
        actions.className = 'shopping-actions';
        actions.append(minus, plus, bought, remove);

        row.append(label, actions);
        li.appendChild(row);
        shoppingList.appendChild(li);
      });
  }

  toggleAddShoppingButton.addEventListener('click', () => {
    if (shoppingPickerWrap.hidden) {
      shoppingPickerWrap.hidden = false;
      updateShoppingAddButton();
      return;
    }
    const selections = getIngredientMultiSelection(shoppingPicker);
    if (selections.length) {
      upsertShoppingItems(selections.map(({ ingredient, qty }) => ({ ingredient_name: ingredient, qty })));
      renderShoppingList();
    }
    clearIngredientMultiSelection(shoppingPicker);
    shoppingPickerWrap.hidden = true;
    updateShoppingAddButton();
  });

  pageRoot?.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Node)) return;
    const inShoppingPicker = shoppingPickerWrap.contains(target) || toggleAddShoppingButton.contains(target);
    if (!inShoppingPicker && !shoppingPickerWrap.hidden) {
      shoppingPickerWrap.hidden = true;
      updateShoppingAddButton();
    }
  });

  renderIngredientMultiPicker(shoppingPicker);
  renderShoppingList();
  updateShoppingAddButton();
  consumeTabHighlight('shopping', shoppingCard);
}

function summarizeIngredients(ingredients, requirements) {
  const requirementMap = getDishRequirementEntries({ ingredients, requirements });
  return [...requirementMap.entries()]
    .map(([ingredient, qty]) => `${ingredientLabel(ingredient)} x${formatQuantity(qty)}`)
    .join(', ');
}

function createDishId(name) {
  const slug = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const base = slug || `dish-${Date.now()}`;
  const existingIds = new Set(getAllDishes().map((dish) => dish.id));
  if (!existingIds.has(base)) return base;
  let index = 2;
  while (existingIds.has(`${base}-${index}`)) index += 1;
  return `${base}-${index}`;
}

function renderDishLibrary() {
  renderTemplate('dishes-template');
  setupBackButton();
  finalizeTabPage('recipe');
  const pageRoot = screen.firstElementChild;

  const stepEl = screen.querySelector('.step');
  if (stepEl) stepEl.textContent = isSetupComplete() ? '' : t('setup_step_2_of_3');

  const dishList = screen.querySelector('#dish-list');
  const dishBuilder = screen.querySelector('#dish-builder');
  const dishNameInput = screen.querySelector('#dish-name-input');
  const dishIngredientPicker = screen.querySelector('#dish-ingredient-picker');
  const dishIngredientList = screen.querySelector('#dish-ingredient-list');
  const toggleDishBuilderButton = screen.querySelector('[data-action="toggle-dish-builder"]');
  const addDishIngredientButton = screen.querySelector('[data-action="add-dish-ingredient"]');
  const saveDishButton = screen.querySelector('[data-action="save-dish"]');
  const cancelDishButton = screen.querySelector('[data-action="cancel-dish"]');
  const continueButton = screen.querySelector('[data-action="to-fridge"]');
  let draftRequirements = new Map();

  function updateDishIngredientButton() {
    if (!addDishIngredientButton) return;
    addDishIngredientButton.textContent = dishIngredientPicker.hidden ? t('add_ingredients') : t('done');
  }

  function updateContinueState() {
    continueButton.disabled = state.selectedDishIds.size === 0;
  }

  function ensureDefaultsSelectedOnce() {
    if (state.selectedDishIds.size > 0) return;
    DISH_CATALOG.forEach((dish) => state.selectedDishIds.add(dish.id));
  }

  function renderDraftIngredients() {
    dishIngredientList.replaceChildren();
    if (draftRequirements.size === 0) {
      const li = document.createElement('li');
      li.textContent = t('no_ingredients_added');
      dishIngredientList.appendChild(li);
      return;
    }

    [...draftRequirements.entries()].forEach(([ingredient, qty]) => {
      const li = document.createElement('li');
      const row = document.createElement('div');
      row.className = 'fridge-row';

      const name = document.createElement('span');
      name.textContent = `${ingredientLabel(ingredient)} x${formatQuantity(qty)}`;

      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'btn btn-ghost btn-mini dish-remove-btn';
      decorateRemoveButton(remove);
      remove.addEventListener('click', () => {
        draftRequirements.delete(ingredient);
        renderDraftIngredients();
      });

      row.append(name, remove);
      li.appendChild(row);
      dishIngredientList.appendChild(li);
    });
  }

  function renderDishList() {
    dishList.replaceChildren();
    const dishes = getSelectedDishes().sort((a, b) => a.name.localeCompare(b.name));
    if (!dishes.length) {
      const li = document.createElement('li');
      li.textContent = t('no_dishes_yet');
      dishList.appendChild(li);
      return;
    }

    dishes.forEach((dish) => {
      const li = document.createElement('li');
      const row = document.createElement('div');
      row.className = 'dish-row';

      const content = document.createElement('div');
      content.className = 'dish-row-content';

      const title = document.createElement('div');
      title.className = 'dish-row-title';
      title.textContent = dishNameLabel(dish.name);

      const subtitle = document.createElement('div');
      subtitle.className = 'dish-row-subtitle';
      subtitle.textContent = summarizeIngredients(dish.ingredients, dish.requirements);

      content.append(title, subtitle);

      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'btn btn-ghost btn-mini dish-remove-btn';
      decorateRemoveButton(remove);
      remove.addEventListener('click', () => {
        state.selectedDishIds.delete(dish.id);
        state.customDishes = state.customDishes.filter((customDish) => customDish.id !== dish.id);
        saveState();
        renderDishList();
        updateContinueState();
      });

      row.append(content, remove);
      li.appendChild(row);
      dishList.appendChild(li);
    });
  }

  toggleDishBuilderButton.addEventListener('click', () => {
    dishBuilder.hidden = !dishBuilder.hidden;
    if (dishBuilder.hidden) {
      dishIngredientPicker.hidden = true;
      clearIngredientMultiSelection(dishIngredientPicker);
      updateDishIngredientButton();
    }
  });

  addDishIngredientButton.addEventListener('click', () => {
    if (dishIngredientPicker.hidden) {
      dishIngredientPicker.hidden = false;
      updateDishIngredientButton();
      return;
    }
    const selections = getIngredientMultiSelection(dishIngredientPicker);
    if (selections.length) {
      selections.forEach(({ ingredient, qty }) => {
        draftRequirements.set(ingredient, normalizeQty((draftRequirements.get(ingredient) || 0) + qty));
      });
    }
    clearIngredientMultiSelection(dishIngredientPicker);
    dishIngredientPicker.hidden = true;
    updateDishIngredientButton();
    renderDraftIngredients();
  });

  pageRoot?.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Node)) return;
    if (dishIngredientPicker.hidden) return;
    if (dishIngredientPicker.contains(target)) return;
    if (addDishIngredientButton.contains(target)) return;
    dishIngredientPicker.hidden = true;
    clearIngredientMultiSelection(dishIngredientPicker);
    updateDishIngredientButton();
  });

  saveDishButton.addEventListener('click', () => {
    const name = dishNameInput.value.trim();
    if (!name || draftRequirements.size === 0) return;

    const requirements = Object.fromEntries([...draftRequirements.entries()]);
    const ingredients = [];
    Object.entries(requirements).forEach(([ingredient, qty]) => {
      const units = Math.max(1, Math.round(qty * 4));
      for (let i = 0; i < units; i += 1) ingredients.push(ingredient);
    });

    const customDish = {
      id: createDishId(name),
      name,
      ingredients,
      requirements
    };

    state.customDishes.push(customDish);
    state.selectedDishIds.add(customDish.id);
    saveState();

    dishNameInput.value = '';
    draftRequirements = new Map();
    dishBuilder.hidden = true;
    dishIngredientPicker.hidden = true;
    clearIngredientMultiSelection(dishIngredientPicker);
    updateDishIngredientButton();
    renderDraftIngredients();
    renderDishList();
    updateContinueState();
  });

  cancelDishButton.addEventListener('click', () => {
    dishNameInput.value = '';
    draftRequirements = new Map();
    dishBuilder.hidden = true;
    dishIngredientPicker.hidden = true;
    clearIngredientMultiSelection(dishIngredientPicker);
    updateDishIngredientButton();
    renderDraftIngredients();
  });

  ensureDefaultsSelectedOnce();
  renderIngredientMultiPicker(dishIngredientPicker);
  updateDishIngredientButton();
  renderDraftIngredients();
  renderDishList();
  updateContinueState();
  continueButton.textContent = isSetupComplete() ? t('save_changes') : t('save_and_next');
  continueButton.addEventListener('click', () => {
    state.setupProgress.recipe = true;
    markOnboardingCompleteIfReady();
    saveState();
    navigateToTab(isSetupComplete() ? 'plan' : 'inventory');
  });
}

function renderFridgeInventory() {
  renderTemplate('fridge-template');
  setupBackButton();
  finalizeTabPage('inventory');
  const pageRoot = screen.firstElementChild;
  const inventoryCard = screen.querySelector('.onboarding-inventory-card');

  const stepEl = screen.querySelector('.step');
  if (stepEl) stepEl.textContent = isSetupComplete() ? '' : t('setup_step_3_of_3');

  const currentList = screen.querySelector('#fridge-current-list');
  const homeButton = screen.querySelector('[data-action="to-home"]');
  const ingredientPickerWrap = screen.querySelector('#ingredient-picker-wrap-onboarding');
  const addIngredientPicker = screen.querySelector('#add-ingredient-picker-onboarding');
  const toggleAddIngredientButton = screen.querySelector('[data-action="toggle-add-ingredient-onboarding"]');
  const photoInput = screen.querySelector('#fridge-photo-input');
  const pickPhotoButton = screen.querySelector('[data-action="pick-fridge-photo"]');
  const scanStatus = screen.querySelector('#scan-status');
  const detectedList = screen.querySelector('#scan-detected-list');
  const addDetectedButton = screen.querySelector('[data-action="add-detected-items"]');
  const cancelDetectedButton = screen.querySelector('[data-action="cancel-detected-items"]');
  let detectedItems = [];

  function updateInventoryAddButton() {
    if (!toggleAddIngredientButton) return;
    toggleAddIngredientButton.textContent = ingredientPickerWrap.hidden ? t('add') : t('done');
  }

  if (pickPhotoButton) pickPhotoButton.textContent = t('scan_with_ollama');
  if (addDetectedButton) addDetectedButton.textContent = t('scan_detected_add');
  if (cancelDetectedButton) cancelDetectedButton.textContent = t('scan_detected_cancel');

  function renderCurrentInventory() {
    currentList.replaceChildren();
    const entries = [...state.fridgeInventory.entries()].sort(([a], [b]) => a.localeCompare(b));
    if (!entries.length) {
      const li = document.createElement('li');
      li.textContent = t('inventory_empty');
      currentList.appendChild(li);
      return;
    }

    entries.forEach(([ingredient, qty]) => {
      const li = document.createElement('li');
      const row = document.createElement('div');
      row.className = 'fridge-row';

      const name = document.createElement('span');
      name.textContent = `${ingredientLabel(ingredient)} x${formatQuantity(qty)}`;

      const controls = document.createElement('div');
      controls.className = 'fridge-controls';

      const minus = document.createElement('button');
      minus.type = 'button';
      minus.className = 'btn btn-ghost btn-mini';
      minus.textContent = '-';
      minus.addEventListener('click', () => {
        consumeFromFridge(ingredient, 1);
        saveState();
        renderCurrentInventory();
      });

      const plus = document.createElement('button');
      plus.type = 'button';
      plus.className = 'btn btn-ghost btn-mini';
      plus.textContent = '+';
      plus.addEventListener('click', () => {
        addToFridge(ingredient, 1);
        saveState();
        renderCurrentInventory();
      });

      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'btn btn-ghost btn-mini';
      decorateRemoveButton(remove);
      remove.addEventListener('click', () => {
        const qtyToRemove = state.fridgeInventory.get(ingredient) || 0;
        consumeFromFridge(ingredient, qtyToRemove);
        saveState();
        renderCurrentInventory();
      });

      controls.append(minus, plus, remove);
      row.append(name, controls);
      li.appendChild(row);
      currentList.appendChild(li);
    });
  }

  function setScanStatus(message, { show = true } = {}) {
    if (!scanStatus) return;
    scanStatus.textContent = message || '';
    scanStatus.hidden = !show || !message;
  }

  function getScanErrorMessage(error) {
    const code = String(error?.message || '');
    if (code === 'scan_functions_missing') return t('scan_error_functions_missing');
    if (code === 'scan_missing_hf_token') return t('scan_error_missing_token');
    if (code === 'heic_converter_missing' || code === 'heic_convert_failed') return t('scan_error_heic_convert');
    if (code.startsWith('scan_backend_')) {
      const details = code.split('__')[1] || '';
      const normalized = details.toLowerCase();
      if (normalized.includes('401') || normalized.includes('403') || normalized.includes('unauthorized')) {
        return t('scan_error_invalid_token');
      }
      if (normalized.includes('429') || normalized.includes('rate') || normalized.includes('quota')) {
        return t('scan_error_rate_limit');
      }
      if (normalized.includes('503') || normalized.includes('loading') || normalized.includes('model')) {
        return t('scan_error_model_unavailable');
      }
      if (details) return `${t('scan_error_detail_prefix')} ${details.slice(0, 180)}`;
    }
    return t('scan_error');
  }

  function renderDetectedItems() {
    if (!detectedList || !addDetectedButton || !cancelDetectedButton) return;
    detectedList.replaceChildren();
    if (!detectedItems.length) {
      detectedList.hidden = true;
      addDetectedButton.hidden = true;
      cancelDetectedButton.hidden = true;
      return;
    }
    detectedList.hidden = false;
    addDetectedButton.hidden = false;
    cancelDetectedButton.hidden = false;

    detectedItems.forEach((item, index) => {
      const li = document.createElement('li');
      const row = document.createElement('div');
      row.className = 'fridge-row';

      const left = document.createElement('label');
      left.className = 'checkbox-row';
      const check = document.createElement('input');
      check.type = 'checkbox';
      check.checked = item.include;
      check.addEventListener('change', () => {
        detectedItems[index].include = check.checked;
      });
      const text = document.createElement('span');
      text.textContent = ingredientLabel(item.ingredient);
      left.append(check, text);

      const qty = document.createElement('input');
      qty.type = 'number';
      qty.className = 'qty-input';
      qty.min = '0.25';
      qty.step = '0.25';
      qty.value = String(item.qty);
      qty.addEventListener('change', () => {
        const parsed = Math.max(0.25, normalizeQty(Number(qty.value) || 1));
        detectedItems[index].qty = parsed;
        qty.value = String(parsed);
      });

      row.append(left, qty);
      li.appendChild(row);
      detectedList.appendChild(li);
    });
  }

  homeButton.disabled = false;

  toggleAddIngredientButton.addEventListener('click', () => {
    if (ingredientPickerWrap.hidden) {
      ingredientPickerWrap.hidden = false;
      updateInventoryAddButton();
      return;
    }
    const selections = getIngredientMultiSelection(addIngredientPicker);
    if (selections.length) {
      selections.forEach(({ ingredient, qty }) => addToFridge(ingredient, qty));
      saveState();
      renderCurrentInventory();
    }
    clearIngredientMultiSelection(addIngredientPicker);
    ingredientPickerWrap.hidden = true;
    updateInventoryAddButton();
  });

  pageRoot?.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Node)) return;
    if (ingredientPickerWrap.hidden) return;
    if (ingredientPickerWrap.contains(target)) return;
    if (toggleAddIngredientButton.contains(target)) return;
    ingredientPickerWrap.hidden = true;
    updateInventoryAddButton();
  });

  pickPhotoButton?.addEventListener('click', () => {
    photoInput?.click();
  });

  async function runPhotoScan() {
    const file = photoInput?.files?.[0];
    if (!file) {
      setScanStatus('', { show: false });
      return;
    }

    if (pickPhotoButton) pickPhotoButton.disabled = true;
    detectedItems = [];
    renderDetectedItems();
    setScanStatus(t('scan_running'));
    try {
      const scanFile = await ensureScannableImageFile(file);
      const fastBase64 = await readImageAsOptimizedBase64(scanFile);
      let items = await detectFridgeItemsWithVisionAPI(fastBase64);
      // If fast/compressed scan finds nothing, retry once with original-quality image.
      if (!items.length) {
        const fullBase64 = await readFileAsBase64(scanFile);
        if (fullBase64 && fullBase64 !== fastBase64) {
          items = await detectFridgeItemsWithVisionAPI(fullBase64);
        }
      }
      detectedItems = items;
      renderDetectedItems();
      if (!items.length) {
        const assisted = SCAN_ASSIST_FALLBACK_INGREDIENTS
          .filter((name) => getIngredientCatalog().includes(name))
          .map((ingredient) => ({ ingredient, qty: 1, include: false }));
        if (assisted.length) {
          detectedItems = assisted;
          renderDetectedItems();
          setScanStatus(t('scan_assist_pick'));
        } else {
          setScanStatus(t('scan_no_items'));
        }
      } else {
        setScanStatus('', { show: false });
      }
    } catch (error) {
      detectedItems = [];
      renderDetectedItems();
      setScanStatus(getScanErrorMessage(error));
    } finally {
      if (photoInput) photoInput.value = '';
      if (pickPhotoButton) pickPhotoButton.disabled = false;
    }
  }

  photoInput?.addEventListener('change', () => {
    runPhotoScan();
  });

  addDetectedButton?.addEventListener('click', () => {
    const selected = detectedItems.filter((item) => item.include && item.qty > 0);
    if (!selected.length) return;
    selected.forEach((item) => addToFridge(item.ingredient, item.qty));
    saveState();
    renderCurrentInventory();
    setScanStatus(t('scan_added'));
  });

  cancelDetectedButton?.addEventListener('click', () => {
    detectedItems = [];
    renderDetectedItems();
    setScanStatus('', { show: false });
  });

  renderCurrentInventory();
  renderIngredientMultiPicker(addIngredientPicker);
  updateInventoryAddButton();
  consumeTabHighlight('inventory', inventoryCard);
  homeButton.textContent = isSetupComplete() ? t('save_changes') : t('save_and_next');
  homeButton.addEventListener('click', () => {
    state.setupProgress.inventory = true;
    markOnboardingCompleteIfReady();
    saveState();
    navigateToTab('plan');
  });
}

function renderHome() {
  renderTemplate('home-template');
  finalizeTabPage('plan');
  const pageRoot = screen.firstElementChild;

  const homeTitle = screen.querySelector('#home-title');
  const homeActions = screen.querySelector('#home-actions');
  const doneMessage = screen.querySelector('#cook-done-message');
  const recommendationCard = screen.querySelector('#recommendation-card');
  const recommendationDetails = screen.querySelector('#recommendation-details');
  const recommendationToggleIcon = screen.querySelector('#recommendation-toggle-icon');
  const toggleRecommendationCardButton = screen.querySelector('[data-action="toggle-recommendation-card"]');

  const recommendButton = screen.querySelector('[data-action="recommend"]');
  const anotherButton = screen.querySelector('[data-action="another"]');
  const addMissingAllButton = screen.querySelector('[data-action="add-missing-all"]');

  const dateDisplay = screen.querySelector('#date-display');
  const datePicker = screen.querySelector('#date-picker');
  const recommendationCountSelect = screen.querySelector('#recommendation-count');
  const cookSelectedButton = screen.querySelector('[data-action="cook-selected"]');
  let activeRecommendationBatch = [];
  let addMissingButtonTimer = null;

  function flashAddMissingButton() {
    addMissingAllButton.disabled = true;
    cookSelectedButton.disabled = true;
    if (addMissingButtonTimer) clearTimeout(addMissingButtonTimer);
    addMissingButtonTimer = setTimeout(() => {
      updateRecommendationActions();
    }, 1800);
  }

  function setRecommendationVisibleForDate(visible) {
    state.recommendationVisibleByDate[state.selectedDateKey] = Boolean(visible);
  }

  function isRecommendationVisibleForDate() {
    return Boolean(state.recommendationVisibleByDate[state.selectedDateKey]);
  }

  function setRecommendationExpanded(expanded) {
    recommendationDetails.hidden = !expanded;
    recommendationToggleIcon.textContent = expanded ? '▴' : '▾';
  }

  function getSelectedDishIdForDate() {
    return state.selectedRecommendationDishByDate[state.selectedDateKey] || null;
  }

  function setSelectedDishIdForDate(dishId) {
    state.selectedRecommendationDishByDate[state.selectedDateKey] = dishId || null;
  }

  function getMissingAddedSetForDate() {
    const raw = state.missingAddedDishesByDate[state.selectedDateKey];
    return new Set(Array.isArray(raw) ? raw : []);
  }

  function getSeenComboSetForDate() {
    const raw = state.seenRecommendationCombosByDate[state.selectedDateKey];
    return new Set(Array.isArray(raw) ? raw : []);
  }

  function setSeenComboSetForDate(setLike) {
    state.seenRecommendationCombosByDate[state.selectedDateKey] = [...new Set(setLike)];
  }

  function setMissingAddedSetForDate(setLike) {
    state.missingAddedDishesByDate[state.selectedDateKey] = [...new Set(setLike)];
  }

  function markMissingAddedForDish(dishId) {
    const set = getMissingAddedSetForDate();
    set.add(dishId);
    setMissingAddedSetForDate(set);
  }

  function hasMissingAddedForDish(dishId) {
    if (!dishId) return false;
    return getMissingAddedSetForDate().has(dishId);
  }

  function clearMissingAddedForUndecided(slots, decidedSet) {
    const set = getMissingAddedSetForDate();
    const slotSet = new Set(slots);
    const next = [...set].filter((id) => slotSet.has(id) && decidedSet.has(id));
    setMissingAddedSetForDate(next);
  }

  function getDecidedSetForSelectedDate() {
    return new Set(getDecidedDishIdsForDate(state.selectedDateKey));
  }

  function getSlotsForSelectedDate() {
    const raw = state.recommendationSlotsByDate[state.selectedDateKey];
    return Array.isArray(raw) ? raw.filter(Boolean) : [];
  }

  function setSlotsForSelectedDate(slots) {
    state.recommendationSlotsByDate[state.selectedDateKey] = [...slots];
  }

  function getTargetRecommendationCount(rankedLength) {
    return Math.max(0, Math.min(state.recommendationCount, rankedLength));
  }

  function combinationCount(n, k) {
    if (k < 0 || k > n) return 0;
    if (k === 0 || k === n) return 1;
    const useK = Math.min(k, n - k);
    let result = 1;
    for (let i = 1; i <= useK; i += 1) {
      result = (result * (n - useK + i)) / i;
      if (result > Number.MAX_SAFE_INTEGER) return Number.MAX_SAFE_INTEGER;
    }
    return Math.floor(result);
  }

  function randomSubset(items, count) {
    const pool = [...items];
    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, count);
  }

  function comboKey(ids, target) {
    return `${target}:${[...ids].sort().join('|')}`;
  }

  function pickNextUniqueSlots(rankedIds, target, decidedSet, currentSlots = [], { avoidCurrent = true } = {}) {
    const fixed = [...decidedSet].filter((id) => rankedIds.includes(id)).slice(0, target);
    const remaining = Math.max(0, target - fixed.length);
    const candidates = rankedIds.filter((id) => !fixed.includes(id));

    if (remaining === 0) return fixed;

    const currentKey = comboKey(currentSlots, target);
    let seen = getSeenComboSetForDate();
    const maxCombos = combinationCount(candidates.length, remaining);
    if (maxCombos > 0 && seen.size >= maxCombos) {
      seen = new Set();
    }

    let selected = null;
    const tries = Math.max(24, Math.min(300, maxCombos * 3 || 24));
    for (let attempt = 0; attempt < tries; attempt += 1) {
      const sample = randomSubset(candidates, remaining).sort((a, b) => rankedIds.indexOf(a) - rankedIds.indexOf(b));
      const comboHasConflict = sample.some((id, index) => {
        const prior = [...fixed, ...sample.slice(0, index)];
        return hasCoreIngredientConflict(id, prior);
      });
      if (comboHasConflict) continue;
      const combo = [...fixed, ...sample];
      const key = comboKey(combo, target);
      if (avoidCurrent && key === currentKey && maxCombos > 1) continue;
      if (seen.has(key)) continue;
      selected = combo;
      seen.add(key);
      break;
    }

    if (!selected) {
      if (maxCombos > 1) {
        seen = new Set();
      }
      const sample = [];
      candidates.forEach((id) => {
        if (sample.length >= remaining) return;
        if (hasCoreIngredientConflict(id, [...fixed, ...sample])) return;
        sample.push(id);
      });
      if (sample.length < remaining) {
        candidates.forEach((id) => {
          if (sample.length >= remaining) return;
          if (sample.includes(id)) return;
          sample.push(id);
        });
      }
      selected = [...fixed, ...sample];
      seen.add(comboKey(selected, target));
    }

    setSeenComboSetForDate(seen);
    return selected;
  }

  function ensureSlots({ resetUndecided = false } = {}) {
    const ranked = getRankedRecommendations();
    if (!ranked.length) {
      setSlotsForSelectedDate([]);
      setDecidedDishIdsForDate(state.selectedDateKey, []);
      setSelectedDishIdForDate(null);
      setMissingAddedSetForDate([]);
      saveState();
      return { ranked, slots: [], decidedSet: new Set() };
    }

    const rankedIds = ranked.map((item) => item.dish.id);
    const target = getTargetRecommendationCount(ranked.length);

    const decided = getDecidedDishIdsForDate(state.selectedDateKey).filter((id) => rankedIds.includes(id));
    setDecidedDishIdsForDate(state.selectedDateKey, decided);
    const decidedSet = new Set(decided);

    let slots = getSlotsForSelectedDate().filter((id) => rankedIds.includes(id));
    if (resetUndecided) {
      slots = slots.filter((id) => decidedSet.has(id));
    }

    decided.forEach((id) => {
      if (!slots.includes(id)) slots.push(id);
    });

    const used = new Set(slots);
    rankedIds.forEach((id) => {
      if (slots.length >= target) return;
      if (used.has(id)) return;
      if (hasCoreIngredientConflict(id, slots)) return;
      slots.push(id);
      used.add(id);
    });

    rankedIds.forEach((id) => {
      if (slots.length >= target) return;
      if (used.has(id)) return;
      slots.push(id);
      used.add(id);
    });

    if (target > 0) {
      const proteinIds = ranked.filter((item) => dishHasProtein(item.dish)).map((item) => item.dish.id);
      const hasProteinInSlots = slots.some((id) => proteinIds.includes(id));
      if (!hasProteinInSlots && proteinIds.length) {
        const proteinPick = proteinIds[0];
        if (slots.length < target && !slots.includes(proteinPick)) {
          slots.push(proteinPick);
        } else if (!slots.includes(proteinPick)) {
          const replaceIndex = slots.findIndex((id) => !decidedSet.has(id));
          if (replaceIndex >= 0) slots[replaceIndex] = proteinPick;
        }
      }
    }

    if (slots.length > target) {
      const decidedInSlots = slots.filter((id) => decidedSet.has(id));
      const undecidedInSlots = slots.filter((id) => !decidedSet.has(id));
      slots = [...decidedInSlots, ...undecidedInSlots].slice(0, target);
    }

    const selectedDishId = getSelectedDishIdForDate();
    if (selectedDishId && !slots.includes(selectedDishId)) {
      setSelectedDishIdForDate(null);
    }

    if (resetUndecided) {
      clearMissingAddedForUndecided(slots, decidedSet);
      setSelectedDishIdForDate(null);
    }

    setSlotsForSelectedDate(slots);
    saveState();
    return { ranked, slots, decidedSet };
  }

  function isAllDecided(slots, decidedSet) {
    return slots.length > 0 && slots.every((id) => decidedSet.has(id));
  }

  function syncCookedState(slots, decidedSet) {
    const allDecided = isAllDecided(slots, decidedSet);
    homeActions.hidden = false;
    recommendButton.hidden = allDecided;
    anotherButton.hidden = allDecided;
    if (allDecided) {
      setRecommendationVisibleForDate(false);
      recommendationCard.hidden = false;
      setRecommendationExpanded(false);
      if (!state.allSetCelebratedByDate[state.selectedDateKey]) {
        burstConfetti();
        state.allSetCelebratedByDate[state.selectedDateKey] = true;
        saveState();
      }
    } else if (state.allSetCelebratedByDate[state.selectedDateKey]) {
      state.allSetCelebratedByDate[state.selectedDateKey] = false;
    }
    doneMessage.hidden = !allDecided;
  }

  function renderDatePicker() {
    datePicker.hidden = true;
    dateDisplay.textContent = formatDateLabel(state.selectedDateKey);
    datePicker.replaceChildren();

    getSelectableDateKeys().forEach((key) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `btn btn-ghost date-option${key === state.selectedDateKey ? ' active' : ''}`;
      button.textContent = formatDateLabel(key);
      button.addEventListener('click', () => {
        state.selectedDateKey = key;
        const existingSlots = Array.isArray(state.recommendationSlotsByDate[key]) ? state.recommendationSlotsByDate[key] : [];
        const existingDecided = Array.isArray(state.decidedDishesByDate[key]) ? state.decidedDishesByDate[key] : [];
        if (existingSlots.length || existingDecided.length) {
          state.recommendationCount = Math.max(1, existingSlots.length, existingDecided.length);
        } else {
          state.recommendationCount = 1;
        }
        datePicker.hidden = true;
        state.recommendationIndex = 0;
        const allPlannedDecided = existingSlots.length > 0 && existingSlots.every((id) => existingDecided.includes(id));
        if (allPlannedDecided) {
          state.recommendationVisibleByDate[key] = false;
        } else if (typeof state.recommendationVisibleByDate[key] !== 'boolean') {
          state.recommendationVisibleByDate[key] = false;
        }
        if (!Array.isArray(state.missingAddedDishesByDate[key])) state.missingAddedDishesByDate[key] = [];
        if (typeof state.selectedRecommendationDishByDate[key] !== 'string') state.selectedRecommendationDishByDate[key] = null;
        saveState();
        navigateTo(renderHome, { pushHistory: false });
      });
      datePicker.appendChild(button);
    });
  }


  function scoreById(id, ranked) {
    const fromRanked = ranked.find((item) => item.dish.id === id);
    if (fromRanked) return fromRanked;
    const dish = getDishById(id);
    return dish ? scoreDish(dish) : null;
  }

  function getSelectedScoreFromBatch(batch, decidedSet) {
    const selectedId = getSelectedDishIdForDate();
    if (!selectedId) return null;
    const score = batch.find((item) => item.dish.id === selectedId) || null;
    if (!score || decidedSet.has(selectedId)) return null;
    return score;
  }

  function updateRecommendationActions() {
    const decidedSet = getDecidedSetForSelectedDate();
    const selected = getSelectedScoreFromBatch(activeRecommendationBatch, decidedSet);
    if (!selected) {
      addMissingAllButton.disabled = true;
      cookSelectedButton.disabled = true;
      return;
    }

    const hasMissing = selected.missingItems.length > 0;
    const missingAlreadyAdded = hasMissingAddedForDish(selected.dish.id);

    addMissingAllButton.disabled = !hasMissing || missingAlreadyAdded;
    cookSelectedButton.disabled = hasMissing && !missingAlreadyAdded;
  }

  function renderCurrentSuggestions() {
    const { ranked, slots, decidedSet } = ensureSlots();
    if (!slots.length) {
      activeRecommendationBatch = [];
      setSelectedDishIdForDate(null);
      addMissingAllButton.disabled = true;
      cookSelectedButton.disabled = true;
      syncCookedState([], decidedSet);
      renderRecommendation([]);
      return;
    }
    const batch = slots.map((id) => scoreById(id, ranked)).filter(Boolean);
    activeRecommendationBatch = batch;
    const allDecided = isAllDecided(slots, decidedSet);
    let selectedDishId = getSelectedDishIdForDate();
    if (allDecided && (!selectedDishId || !slots.includes(selectedDishId))) {
      selectedDishId = slots[0] || null;
      setSelectedDishIdForDate(selectedDishId);
      saveState();
    }
    syncCookedState(slots, decidedSet);
    renderRecommendation(batch, {
      decidedDishIds: decidedSet,
      selectedDishId,
      missingAddedDishIds: getMissingAddedSetForDate(),
      onSelectDish: (item) => {
        setSelectedDishIdForDate(item.dish.id);
        saveState();
        renderCurrentSuggestions();
      }
    });
    updateRecommendationActions();
  }

  function recommend({ resetUndecided = false, forceUnique = false } = {}) {
    const { ranked, slots, decidedSet } = ensureSlots({ resetUndecided });
    if (forceUnique) {
      const target = getTargetRecommendationCount(ranked.length);
      const nextSlots = pickNextUniqueSlots(ranked.map((item) => item.dish.id), target, decidedSet, slots, {
        avoidCurrent: slots.length > 0
      });
      setSlotsForSelectedDate(nextSlots);
      clearMissingAddedForUndecided(nextSlots, decidedSet);
      setSelectedDishIdForDate(null);
      saveState();
    }
    renderCurrentSuggestions();
  }

  dateDisplay.addEventListener('click', () => {
    datePicker.hidden = !datePicker.hidden;
    dateDisplay.classList.toggle('open', !datePicker.hidden);
  });

  screen.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target.closest('#date-display') || target.closest('#date-picker')) return;
    if (!datePicker.hidden) {
      datePicker.hidden = true;
      dateDisplay.classList.remove('open');
    }
  });

  recommendationCountSelect.value = String(state.recommendationCount);
  recommendationCountSelect.addEventListener('change', () => {
    const previousSlots = getSlotsForSelectedDate();
    const previousDecidedSet = getDecidedSetForSelectedDate();
    const wasAllDecided = isAllDecided(previousSlots, previousDecidedSet);
    const next = Math.min(10, Math.max(1, Math.floor(Number(recommendationCountSelect.value) || 1)));
    state.recommendationCount = next;
    const { slots, decidedSet } = ensureSlots({ resetUndecided: false });

    const increasedBeyondCookedCount = wasAllDecided && next > decidedSet.size;
    if (increasedBeyondCookedCount) {
      setRecommendationVisibleForDate(true);
      saveState();
      renderCurrentSuggestions();
      setRecommendationExpanded(true);
      return;
    }

    if (isRecommendationVisibleForDate()) {
      saveState();
      renderCurrentSuggestions();
      return;
    }

    syncCookedState(slots, decidedSet);
    setSelectedDishIdForDate(null);
    saveState();
    renderRecommendation([]);
    setRecommendationExpanded(false);
  });

  recommendButton.addEventListener('click', () => {
    setRecommendationVisibleForDate(true);
    setSelectedDishIdForDate(null);
    setMissingAddedSetForDate([]);
    saveState();
    recommend({ resetUndecided: true, forceUnique: true });
    setRecommendationExpanded(true);
  });

  anotherButton.addEventListener('click', () => {
    if (!isRecommendationVisibleForDate()) return;
    const { ranked, slots, decidedSet } = ensureSlots({ resetUndecided: false });
    if (!ranked.length) {
      renderCurrentSuggestions();
      return;
    }
    const target = getTargetRecommendationCount(ranked.length);
    const nextSlots = pickNextUniqueSlots(ranked.map((item) => item.dish.id), target, decidedSet, slots, { avoidCurrent: true });
    setSlotsForSelectedDate(nextSlots);
    clearMissingAddedForUndecided(nextSlots, decidedSet);
    setSelectedDishIdForDate(null);
    saveState();
    renderCurrentSuggestions();
  });

  addMissingAllButton.addEventListener('click', () => {
    const decidedSet = getDecidedSetForSelectedDate();
    const selected = getSelectedScoreFromBatch(activeRecommendationBatch, decidedSet);
    if (!selected) return;
    if (hasMissingAddedForDish(selected.dish.id)) return;
    const missing = selected.missingItems || [];
    addMissingAllButton.disabled = missing.length === 0;
    if (!missing.length) return;
    upsertShoppingItems(missing);
    markMissingAddedForDish(selected.dish.id);
    saveState();
    const count = missing.reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
    triggerTabFeedback('shopping', count);
    flashAddMissingButton();
    renderCurrentSuggestions();
  });

  cookSelectedButton.addEventListener('click', () => {
    const decidedSet = getDecidedSetForSelectedDate();
    const selected = getSelectedScoreFromBatch(activeRecommendationBatch, decidedSet);
    if (!selected) return;

    const hasMissing = (selected.missingItems || []).length > 0;
    if (hasMissing && !hasMissingAddedForDish(selected.dish.id)) return;

    getDishRequirementEntries(selected.dish).forEach((requiredQty, ingredient) => {
      consumeFromFridge(ingredient, requiredQty);
    });

    const decided = new Set(getDecidedDishIdsForDate(state.selectedDateKey));
    decided.add(selected.dish.id);
    setDecidedDishIdsForDate(state.selectedDateKey, [...decided]);
    state.lastCookedByDate[state.selectedDateKey] = selected.dish.id;
    saveState();
    navigateTo(renderHome, { pushHistory: false });
  });

  toggleRecommendationCardButton.addEventListener('click', () => {
    if (recommendationCard.hidden) return;
    setRecommendationExpanded(recommendationDetails.hidden);
  });

  renderDatePicker();
  const initialSlots = getSlotsForSelectedDate();
  const initialDecided = getDecidedSetForSelectedDate();
  const initialVisible = isRecommendationVisibleForDate();
  syncCookedState(initialSlots, initialDecided);
  recommendationCard.hidden = false;
  const initialAllDecided = isAllDecided(initialSlots, initialDecided);
  setRecommendationExpanded(initialVisible && !initialAllDecided);
  addMissingAllButton.disabled = true;
  cookSelectedButton.disabled = true;
  if (initialVisible || initialAllDecided) {
    renderCurrentSuggestions();
  } else {
    activeRecommendationBatch = [];
    setSelectedDishIdForDate(null);
    renderRecommendation([]);
  }
}

async function initializeApp() {
  if (!authToken) {
    showAuthGate();
    return;
  }
  try {
    const identity = await apiRequest('/auth/me');
    currentUser = identity.user;
    await loadState();
    document.documentElement.lang = state.language;
    applyDayRollover();
    navigateTo(renderPromise, { pushHistory: false });
  } catch (_error) {
    sessionStorage.removeItem(AUTH_TOKEN_KEY);
    authToken = '';
    showAuthGate('Please sign in to continue.');
  }
}

initializeApp();
