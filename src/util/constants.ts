export interface WorkspaceTab {
    app: string;
    id: string;
    url?: string;
    title?: string;
}

// localStorage key
export enum LocalStorageKey {
    OPENED_TABS = 'openedTabs',
    ACTIVE_TAB = 'activeTab',
    LAST_SHOW_DEVTOOLS = 'lastShowDevtools',
    SHOW_FONT_ADVICE = 'showFontAdvice',
}

export enum Events {
    APP_LOAD = 'APP_LOAD',

    OPEN_APP = 'OPEN_APP',
    CLOSE_APP = 'CLOSE_APP',
    OPEN_LINK = 'OPEN_LINK',
    TOGGLE_NAV_MENU = 'TOGGLE_NAV_MENU',
    CHANGE_LANGUAGE = 'CHANGE_LANGUAGE',
    SHOW_DEVTOOLS = 'SHOW_DEVTOOLS',

    RAISE_ISSUE = 'RAISE_ISSUE',
    JOIN_ZULIP = 'JOIN_ZULIP',
    FOLLOW_BILIBILI = 'FOLLOW_BILIBILI',
    DOWNLOAD_FONT = 'DOWNLOAD_FONT',
}

export const FRAME_ID_PREFIX = 'rmg-home:frame-';

export const QUERY_STRINGS = {
    APP: 'app',
    SEARCH_PARAMS: 'searchParams',
    SEARCH_PARAMS_SHORT: 's',
    HASH_PARAMS: 'hashParams',
    HASH_PARAMS_SHORT: 'h',
};

export enum SAVE_KEY {
    RMP = 'rmp__param',
}
