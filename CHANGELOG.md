# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Created By: BENGUERGOURA Oussama & HADJERSI Mohamed | 20/10/2024

//add new section for new release 

## [1.7.12]

### Fixed

* Display 3-dots action menu (`MenuIcon` and `ContextMenu`) in `CalendarTimeGrid` when `:displayTimes="true"` is enabled:
  - Forwarded `contextMenuActions` and `@daySelected` from `PureCalendar.vue` to `CalendarTimeGrid.vue`.
  - Rendered the 3-dots action button in each day heading (`.gts-time-grid-heading`) when global or per-day actions are provided, passing `(day, event)` to `action.onClick`, closing any other open menu, and elevating `z-index` while open.
  - Forwarded per-day `actions` from `datesContent` entries in `CalendarComponent.vue`.
  - Updated `CalendarExample.vue` and added unit tests in `CalendarTimeGrid.spec.js` and `CalendarComponent.spec.js`.

## [1.7.10]

### Changed

* Transfer border from `gts-card-content` to `gts-card-container`

### Removed

* Remove `span` wrapper for custom table cell formatted.

## [1.7.6]

### Added

* Add custom rendering for `CalendarTimeGrid` component for displaying times in `CalendarComponent`


## [1.7.5]

### Added

* Add custom rendering for `ListBox`:
  - Added `:formatter` prop as a function `(item, index) => VueComponent` allowing custom Vue component rendering for each option item in the listbox.

## [1.7.4]

### Added

* Add `TabPanel` component:
  - New accessible, controlled tab navigation component accepting `tabs: Array<Tab>` and `currentTab: String`.
  - Tab schema supports `name`, `title`, `icon` (Vue component), `component` (Vue component to display), `disabled`, `badge`, and `badgeTheme`.
  - Strict controlled behavior: clicking a tab emits events (`changeTab`, `update:currentTab`, `tabChange`, `tabClick`), and tab switching occurs if and only if `currentTab` is updated.
  - Multiple visual variants (`line`, `pill`, `card`, `bordered`) and orientations (`horizontal`, `vertical`).
* Add `formatter` prop to `ListBox`:
  - Added `:formatter` prop as a function `(item, index) => VueComponent` allowing custom Vue component rendering for each option item in the listbox.
  - Forwarded `:item="option"` and `:index="index"` down to the rendered component.
  - Provided graceful fallback to `option.label` when `formatter` is not passed or returns `null`.
  - Added `:formatSelected` prop allowing custom component rendering for the selected input display.
  - Updated `InputExemple.vue`, `README.md`, and added unit tests in `TextInput.spec.js`.

## [1.7.3]

### Added

* Add actions to calendar cell:
  - Added `:actions` prop to `CalendarComponent` to pass contextual actions down to all calendar views (monthly, weekly, daily).
  - Implemented 3-dots action menu (`MenuIcon` and `ContextMenu`) in `CalendarMonthlyInfo.vue`, `CalendarWeeklyInfo.vue`, and `CalendarDailyInfo.vue`.
  - Supported day-specific actions via `calendarDay.actions` with fallback to global `actions`.
  - Forwarded the selected `calendarDay` and `event` to the action's `onClick(calendarDay, event)` handler.
  - Updated `CalendarExample.vue` and `README.md` with usage instructions and interactive demonstrations.
  - Added unit test coverage for calendar cell actions in `CalendarComponent.spec.js`.
 

## [1.7.1]

### Added

* Support server-side pagination in `DataTable`: [GTS-PRINT#69](https://quire.io/w/GTS-PRINT31/69)
  - Added `preventPginationAutoSlice` prop to bypass automatic client-side slicing and always display the exact data passed via `:items`, allowing manual handling and feeding of the correct dataset slice corresponding to the active page.
  - Added events `changePage`, `lengthPageChanged`, `previousPage`, and `nextPage`.
  - Refactored `DataTableExemple.vue` with a realistic server-side pagination example demonstrating Next, Previous, page length changes, and reactive pagination stats against a simulated server dataset.
  - Added unit tests for `preventPginationAutoSlice` in `DataTable.spec.js`.

* Enhance `CalendarComponent` behaviour: [GTS-PRINT#68](https://quire.io/w/GTS-PRINT31/68)
  - Add `defaultContent` prop to render default content/components for empty calendar cells.
  - Add `firstDayOfWeek` prop to configure the first day of the week (e.g. Monday, Sunday, Saturday).
  - Add English, French, and Arabic (`ar.json`) translations for calendar view types, Today marker, day names, and empty state labels.
  - Add interactive examples in `CalendarExample.vue` showcasing default empty cell content, week start day selection, and live language switching (EN / FR / AR).

## [1.7.1]

### Fixed

* Fix Calendar cell width not right ajusted when content is too large.
 

## [1.7.0]

### Added

* Refactor `DataTable` filtering process: [GTS-PRINT#68](https://quire.io/w/GTS-PRINT31/68)
  - Replace client-side-only filtering with server-side filtering support via emitted `@onFilter` / `@filter` events carrying a JSON payload `{ [fieldName]: value }`.
  - Added `preventLocalFilter` (and alias `disableLocalFilter`) prop to allow bypassing internal tableData filtering.
  - Added `additionalFilters` prop to define filter fields that are not part of the table columns.
  - Added `DataTableFilterField` component and `#filter-content="{ FilterField }"` slot for zero-configuration input positioning inside the default dialog without manually handling dialogs or setting up input props.
  - Exposed `filterInputRefs`, `getFilterInputRef(name)`, `setFilter(name, val)`, and `getFilterPayload()` on `DataTable`.
  - Added scoped slots `#filter-dialog`, `#filter-content`, `#filter-field-[name]`, and `#filters` for custom layouts.

### Fixed

* Fix AutoComplete to trigger change event when selection change from options
* Fix `MapAutoComplete` to clear `AddressMapPicker` previous selected value when typing in input, avoid re-triggering address lookup loops, and ensure suggestions appear when typing after initial address selection.

## [1.6.4]

### Added

* Adding scroll to dialog parent
* Refactor `Dialog` rendering behavior using Portal pattern to dynamically mount inside a single `gts-dialog-container` direct child of `<body>` with stacking, z-index management, and accessibility support.

## [1.6.3]
 
### Fixed

* Removing infinity loop when binding default address in `MapAutoComplete` : [GTS-PRINT#67] (https://quire.io/w/GTS-PRINT31/67)

### Security

## [1.6.0] 

### Added

* Adding serach input in `AdressAutoComplete` : [GTS-PRINT#66] (https://quire.io/w/GTS-PRINT31/66)
* Adding toggle button in `BarSide` : [GTS-PRINT#66] (https://quire.io/w/GTS-PRINT31/66)
* Adding new feature to `CalendarComponent` : [GTS-PRINT#35] (https://quire.io/w/GTS-PRINT31/35)
  - Add day display mode.

### Changed

* Update `DataTable` to display full date in range selection mode. [GTS-PRINT#35] (https://quire.io/w/GTS-PRINT31/35)

* Relpace required text to `(*)` in `Input` component. 

### Deprecated

### Removed
 
### Fixed

### Security

## [1.5.0] 

### Added

* Adding feature to automatically filter DataTable fields : [GTS-PRINT#63] (https://quire.io/w/GTS-PRINT31/63)

### Changed

### Deprecated

### Removed
 
### Fixed

### Security

## [1.4.3] 

### Added

* Adding new behavior to `DialogComponent` : [GTS-PRINT#62] (https://quire.io/w/GTS-PRINT31/62)
  - Make dialog resizeble for height and width.
  - Make dialog movable (drag and drop).

### Changed

### Deprecated

### Removed
 
### Fixed

### Security

## [1.4.2] 

### Added

* Bind and detect changes default address in `MapAutoComplete`.

### Changed

### Deprecated

### Removed
 
### Fixed

### Security

## [1.4.1] 

### Added

* Adding `radius` to `AddressMapPicker` to make search more flexible. [GTS-PRINT#61] (https://quire.io/w/GTS-PRINT31/61)

### Changed

### Deprecated

### Removed
 
### Fixed

 
### Security





## [1.3.5] 

### Added

* Adding map picker : [GTS-PRINT#60] (https://quire.io/w/GTS-PRINT31/60)
  - Adding `MapAutoComplete` which give the ability to tap addresses and pick up from map.
  - Adding only map picker component.
* Handling translations labels and adding locales for the project.

### Changed

### Deprecated

### Removed
 
### Fixed

 
### Security




## [1.3.5] 

### Added

* Add more props to `ListBox` : [GTS-PRINT#59] (https://quire.io/w/GTS-PRINT31/59)
  - Add prop to display default itme label.
  - Add prop to indicate if default item is selectable or no.
  - Add disabled prop for option to prevent selection of some items.

### Changed

### Deprecated

### Removed
 
### Fixed

 
### Security



## [1.3.4] 

### Added

* Adding set up default value passed by user for listbox.

### Changed

### Deprecated

### Removed
 
### Fixed

* Adding code controlled value for listbox.
 
### Security


## [1.3.3] 

### Added

* Changes in `ButtonComponent`widths :
  - Set the css `width: 100%` for `gts-button` .

### Changed

### Deprecated

### Removed
 
### Fixed

 
### Security

## [1.3.2] 

### Added

### Changed

* Set min-width for context menu item and remove hard width. [GTS-PRINT#57] (https://quire.io/w/GTS-PRINT31/57)

### Deprecated

### Removed
 
### Fixed

* Stopping click propagation when toggle changed in `ToggleComponent` [GTS-PRINT#57] (https://quire.io/w/GTS-PRINT31/57)

### Security

## [1.3.0] 

### Added

* Adding PDF export functionality to `DataTable` component using `jspdf` and `jspdf-autotable`. [GTS-PRINT#56] (https://quire.io/w/GTS-PRINT31/56)
* Adding intelligent sorting support for Dates (DD/MM/YYYY), Numbers, and Alphanumeric strings in `DataTable`.[GTS-PRINT#56] (https://quire.io/w/GTS-PRINT31/56)
* Adding `AutoComplete` component. [GTS-PRINT#55] (https://quire.io/w/GTS-PRINT31/55)
* Adding `isStrictMonth` prop to `CalendarComponent` to support strict month display mode. [GTS-PRINT#43] (https://quire.io/w/GTS-PRINT31/43)
* Adding `ToggleComponent` (Switch) with `noBind` prop for manual control option. [GTS-PRINT#17] (https://quire.io/w/GTS-PRINT31/17)
* Adding column visibility toggling to `DataTable` via "COLUMNS" context menu. [GTS-PRINT#56] (https://quire.io/w/GTS-PRINT31/56)
* Adding "Hide" column option to `DataTable` sorting menu. [GTS-PRINT#56] (https://quire.io/w/GTS-PRINT31/56)

### Changed

* Improved `DataTable` sorting to use header `name` for property lookup. [GTS-PRINT#56] (https://quire.io/w/GTS-PRINT31/56)
* Updated `DataTable` PDF export to include only visible columns. [GTS-PRINT#56] (https://quire.io/w/GTS-PRINT31/56)
* Made `isPaginable`, `isScrollable`, and `paginationConfig` props in `DataTable` optional. [GTS-PRINT#52] (https://quire.io/w/GTS-PRINT31/52)
* Updated `DataTablePagination` `pageLengthTitle` prop type to `String`.
* Updated `CalendarComponent` to adjust header dates when `isStrictMonth` is enabled. [GTS-PRINT#43] (https://quire.io/w/GTS-PRINT31/43)

 
### Deprecated

### Removed
 
### Fixed

* Fixed `ContextMenu` positioning to align correctly with mouse click coordinates. [GTS-PRINT#56] (https://quire.io/w/GTS-PRINT31/56)
* Fixed `sortBy` not being updated when selecting "Sort Desc" in `DataTable` context menu. [GTS-PRINT#54] (https://quire.io/w/GTS-PRINT31/54)

### Security


## [1.1.2] 

### Added
 
### Changed

* Changes in `ButtonComponent`widths :
  - Change `gts-button-container`to take  `min-width: max-content;`.
  - Remove from `gts-button` the css `width: 100%`.
 
### Deprecated

### Removed
 
### Fixed

### Security


## [1.1.0] 

### Added

* Activating sort functions. [GTS-PRINT#52] (https://quire.io/w/GTS-PRINT31/52)
* Adding custom sort function, to activate it you should pass a function named `compare` to table header configuration. [GTS-PRINT#52] (https://quire.io/w/GTS-PRINT31/52)

### Changed

* Enhance pagination configuration: [GTS-PRINT#52] (https://quire.io/w/GTS-PRINT31/52)
  - Adding a defualt pagination if no one is specified and isPagination=true.
  - Add prop to `DataTable` hide/show pagination component.
  - Replace programmed scrollbar by default html scrollbar.
* Replace pure table sorting menu to `ContextMenu`. [GTS-PRINT#52] (https://quire.io/w/GTS-PRINT31/52)

### Deprecated

### Removed

* Remove default margin=50px from `DataTable` component. [GTS-PRINT#52] (https://quire.io/w/GTS-PRINT31/52)

### Fixed

* The `DataTable` display 2 scrollbar. [GTS-PRINT#52] (https://quire.io/w/GTS-PRINT31/52)

### Security



## [1.0.20] 

### Added

### Changed

* `Input` has no default `min-height` now.
* `ButtonComponent`:
    - has default `width: fit-content` to prevent occupating all ligne space.
    - Making content to center.


### Deprecated

### Removed

### Fixed

### Security


## [1.0.18] 

### Added

### Changed

* Add scroll to `BarSide`

### Deprecated

### Removed

### Fixed

* Fix size of date calendar selector.
* Fix `ToolTip` is hided if parent has scroll.

### Security


## [1.0.17] 

### Added

### Changed

* `ButtonComponent` style changed :
  - the className props it's now affected to `gts-button-container`.
  - `ButtonComponent` in flex it's occupate available space.
* Enhance `Accordion` background color.

### Deprecated

### Removed

### Fixed

### Security


## [1.0.13] 

### Added
* adding css className to column in tbale header config [GTS-PRINT#50] (https://quire.io/w/GTS-PRINT31/50)
* Adding `NotificationComponent` to show localy notification and globaly animated notification via `NotificationPlugin` . [GTS-PRINT#48] (https://quire.io/w/GTS-PRINT31/48)
* Adding `ClassName` and `id` to inputs. [GTS-PRINT#49] (https://quire.io/w/GTS-PRINT31/49)
* Adding `disabledFirstBtn` & `disabledLastBtn` props to `ConfirmationDialog`. [GTS-PRINT#46] (https://quire.io/w/GTS-PRINT31/46)
* Adding `disabled` props to `ButtonComponent`. [GTS-PRINT#46] (https://quire.io/w/GTS-PRINT31/46)
* Adding actions props to `PureCalendar`. [GTS-PRINT#8] (https://quire.io/w/GTS-PRINT31/35)
* Adding context menu to `CalendarMonthlyInfo` . [GTS-PRINT#8] (https://quire.io/w/GTS-PRINT31/35)
* Pure coded documentation page was added. [GTS-PRINT#8] (https://quire.io/w/GTS-PRINT31/8)
* Handling today/selectCalendarDate to setup dates display on `CalendarComponent`
* Add calendar icon & today button to `CalendarHeader`  (https://quire.io/w/GTS-PRINT31/35)
* Add the a simple `CalendarComponent` with the minimum of configuration (Show Readme)

### Changed

* Ajustement of `ButtonComponent` hover. [GTS-PRINT#42] (https://quire.io/w/GTS-PRINT31/42)
* The name of `CalendarComponent` is changed to `PureCalendar`.

### Deprecated

### Removed

* The handling of timeslots displaying should be in the projects that use this lib.

### Fixed

* Fixed display table content to left and adding break lines when column is long.  [GTS-PRINT#50] (https://quire.io/w/GTS-PRINT31/50)
* Adding default color to `ListBox`.  [GTS-PRINT#45] (https://quire.io/w/GTS-PRINT31/45)
* content not synchrone with current date selected. 
* switching between months and weeks not coherent.

### Security



## [1.0.6] 

### Added

* Exporting all style directory (colors , fonts , ...) to be used in projects hosts .
* Add `noBind` prop in `CheckBox` to prevent auto toggle on click and juste toggle if `isChecked` changed.  [GTS-PRINT#40] (https://quire.io/w/GTS-PRINT31/40)

### Changed

### Deprecated

### Removed

### Fixed

### Security


## [1.0.4] 

### Added

* Exporting `NoContent` component. [GTS-PRINT#24] (https://quire.io/w/GTS-PRINT31/24)
* Adding `NoContent` component. [GTS-PRINT#24] (https://quire.io/w/GTS-PRINT31/24)

### Changed

### Deprecated

### Removed

### Fixed

* Empty items `ListBox` crashes. [GTS-PRINT#39] (https://quire.io/w/GTS-PRINT31/39)

### Security


## [1.0.0] 

### Added

* Adding `CalendarExample` component. [GTS-PRINT#35] (https://quire.io/w/GTS-PRINT31/35)
* Adding events to `CalendarComponent`. [GTS-PRINT#35] (https://quire.io/w/GTS-PRINT31/35)
* Adding new properties to `CalendarComponent` to make it fully dynamic. [GTS-PRINT#35] (https://quire.io/w/GTS-PRINT31/35)
* Adding `calendarData` props to `CalendarWeekly` & `CalendarMonthly` components. [GTS-PRINT#35] (https://quire.io/w/GTS-PRINT31/35)
* Centralize calendar information in `CalendarComponent` components to pass it to the childs. [GTS-PRINT#35] (https://quire.io/w/GTS-PRINT31/35)
* Adding `ToolTip` component. [GTS-PRINT#38] (https://quire.io/w/GTS-PRINT31/38)
* Adding `ContextMenu` component. [GTS-PRINT#37] (https://quire.io/w/GTS-PRINT31/37)
* Adding `calendars.js` file to handle calendars types constants. [GTS-PRINT#35] (https://quire.io/w/GTS-PRINT31/35)
* Adding `CalendarComponent` component to handle dynamic calendar display. [GTS-PRINT#35] (https://quire.io/w/GTS-PRINT31/35)
* Adding `CalendarHeader` component to handle calendar types display. [GTS-PRINT#35] (https://quire.io/w/GTS-PRINT31/35)
* Adding `CalendarWeeklyInfo` component to handle calendar day information for week display. [GTS-PRINT#35] (https://quire.io/w/GTS-PRINT31/35)
* Adding `past, today, future` css class to handle display. [GTS-PRINT#35] (https://quire.io/w/GTS-PRINT31/35)
* Adding `CalendarMonthlyInfo` component to handle calendar day information for month display. [GTS-PRINT#35] (https://quire.io/w/GTS-PRINT31/35)
* Adding First part of `CalendarMonthly` component. [GTS-PRINT#35] (https://quire.io/w/GTS-PRINT31/35)
* Adding First part of `CalendarWeekly` component. [GTS-PRINT#35] (https://quire.io/w/GTS-PRINT31/35)
* Adding `CardComponent` with test and documentation. [GTS-PRINT#32](https://quire.io/w/GTS-PRINT31/32)
* Adding documentation for `BadgeComponent`. [GTS-PRINT#30](https://quire.io/w/GTS-PRINT31/30)
* Adding `badges.js` file which contain constant badge css theme class [GTS-PRINT#30](https://quire.io/w/GTS-PRINT31/30)
* Adding `BadgeExample` component .[GTS-PRINT#30](https://quire.io/w/GTS-PRINT31/30)
* Adding `BadgeComponent` component .[GTS-PRINT#30](https://quire.io/w/GTS-PRINT31/30)
* Adding selected value to `listBox` component. [GTS-PRINT#33](https://quire.io/w/GTS-PRINT31/33)  
* Adding binding `v-model:isChecked` to bind checkbox value.
* Adding `type` property to `ButtonComponent` component. [GTS-PRINT#66](https://quire.io/w/GTS_Golden_Technology_Solutions/66)
* Adding the possibility to show/hide password input. [GTS-PRINT#25](https://quire.io/w/GTS-PRINT31/25)  
* Adding `maska` library to `TextInput` components. [GTS-PRINT#27](https://quire.io/w/GTS-PRINT31/27) 
* Adding the possibility to specify barside selected item. [GTS-PRINT#29](https://quire.io/w/GTS-PRINT31/29) 
* Adding `AccordionPanel` and `AccordionComponent` components with `README.md`. [GTS-PRINT#19](https://quire.io/w/GTS-PRINT31/19) 
* Adding two-way binding for `value` prop from `TextInput`and `TextInputArea`. [GTS-PRINT#19](https://quire.io/w/GTS-PRINT31/19)
* Adding `DataTablePagiation` component for handling pagination of table.[GTS-PRINT#1](https://quire.io/w/GTS-PRINT31/1)
* Exporting constant buttons file to be used in external projects. [GTS-PRINT#4](https://quire.io/w/GTS-PRINT31/4)
* Adding `CheckBox` component with his tests and documentation. [GTS-PRINT#16](https://quire.io/w/GTS-PRINT31/16)
* Adding `RadioButton`and `RadioGroup` components with his tests and documentation. [GTS-PRINT#15](https://quire.io/w/GTS-PRINT31/15)
* Adding `BasicDialog` and `ConfirmationDialog` with his tests and documentation. [GTS-PRINT#7](https://quire.io/w/GTS-PRINT31/7)
* Adding documentation for `BarSide`, `Input`, `DataTable`. [GTS-PRINT#14](https://quire.io/w/GTS-PRINT31/14)
* Adding `ButtonsComponent` in `index.js` file. [GTS-PRINT#4](https://quire.io/w/GTS-PRINT31/4)
* Adding `Buttons.spec.js` for testing `ButtonComponent` componement. [GTS-PRINT#4](https://quire.io/w/GTS-PRINT31/4)
* Adding buttons desing for all classe in `buttons.js` file[GTS-PRINT#4](https://quire.io/w/GTS-PRINT31/4)
* Adding `buttons.js` file which contain constant button css class [GTS-PRINT#4](https://quire.io/w/GTS-PRINT31/4)
* Adding `ButtonExample` component .[GTS-PRINT#4](https://quire.io/w/GTS-PRINT31/4)
* Adding `ButtonComponent` component .[GTS-PRINT#4](https://quire.io/w/GTS-PRINT31/4)
* Adding borders for inputs when `hover`. [GTS-PRINT#5](https://quire.io/w/GTS-PRINT31/5)
* Adding `ListBox` component. [GTS-PRINT#12](https://quire.io/w/GTS-PRINT31/12)
* Adding tests for `ListBox` component. [GTS-PRINT#12](https://quire.io/w/GTS-PRINT31/12)
* Adding dynamic effect when `BarSideItem` hovred. [GTS-PRINT#5](https://quire.io/w/GTS-PRINT31/5)
* Adding `DataTablePagiation.spec.js` for testing `DataTablePagiation` componement.[GTS-PRINT#1](https://quire.io/w/GTS-PRINT31/1)
* Adding `DataTablePagiation` component for handling pagination of table.[GTS-PRINT#1](https://quire.io/w/GTS-PRINT31/1)
* Adding `DataTable` component for displaying a specific datas and actions.[GTS-PRINT#1](https://quire.io/w/GTS-PRINT31/1)
* Adding `DataTablePagiation.spec.js` fot testing `DataTablePagiation` componement.[GTS-PRINT#1](https://quire.io/w/GTS-PRINT31/1)
* Adding `DataTablePagiation` component for handling pagination of table.[GTS-PRINT#1](https://quire.io/w/GTS-PRINT31/1)
* Adding `DataTable` component for displaying a specific datas and actions.[GTS-PRINT#1](https://quire.io/w/GTS-PRINT31/1)
* Exporting css colors file to be used in external projects. [GTS-PRINT#11](https://quire.io/w/GTS-PRINT31/11)
* Adding `BarSideExemple` page that allows us to generate all possible BarSide component creations. [GTS-PRINT#5](https://quire.io/w/GTS-PRINT31/5)
* Adding `TextInputExemple` page that allows us to generate all possible Input component creations. [GTS-PRINT#5](https://quire.io/w/GTS-PRINT31/5)
* Adding `TextInput` component. [GTS-PRINT#5](https://quire.io/w/GTS-PRINT31/5)
* Adding `TextInputArea` component. [GTS-PRINT#5](https://quire.io/w/GTS-PRINT31/5)
* Adding `TextInput` test suites. [GTS-PRINT#5](https://quire.io/w/GTS-PRINT31/5)
* Adding `BarSide` test suites. [GTS-PRINT#6](https://quire.io/w/GTS-PRINT31/6)
* Creating `BarSide`component with multiple `BarSideMenu` and `BarSideItem`. [GTS-PRINT#2](https://quire.io/w/GTS-PRINT31/2)

### Changed

* Update `CalendarComponent` README file. [GTS-PRINT#35] (https://quire.io/w/GTS-PRINT31/35)
* BarSide `Logo` section now take a component. [GTS-PRINT#28](https://quire.io/w/GTS-PRINT31/28)
* Remove `value` prop from `TextInput`and `TextInputArea`. [GTS-PRINT#19](https://quire.io/w/GTS-PRINT31/19)
* updating `DataTable` style to handle full width [GTS-PRINT#1](https://quire.io/w/GTS-PRINT31/1)
* updating icon type to accept multiple value`[String, Object]` [GTS-PRINT#1](https://quire.io/w/GTS-PRINT31/1)
* updating paginationConfig and move it form `DataTablePagiation` to `DataTable` [GTS-PRINT#1](https://quire.io/w/GTS-PRINT31/1)
* Updating button README file [GTS-PRINT#4](https://quire.io/w/GTS-PRINT31/4)

### Deprecated

### Removed

### Fixed

* `ListBox` value changed does't emit the event.
* Adding scroll to `ListBox` to prevent a Long liste rendering. [GTS-PRINT#18](https://quire.io/w/GTS-PRINT31/18)
* `ListBox` push next item when option displaying. [GTS-PRINT#18](https://quire.io/w/GTS-PRINT31/18)
* Adding `markRaw` to remove vue warn.[GTS-PRINT#1](https://quire.io/w/GTS-PRINT31/1)
* Adding `RadioButton` default checked not working. [GTS-PRINT#15](https://quire.io/w/GTS-PRINT31/15)

### Security


 
