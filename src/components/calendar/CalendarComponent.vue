<template>

  <PureCalendar :key="currentLocale" :headerConfig="headerConfig" :calendarContentConfig="calendarContentConfig"
    :contextMenuActions="resolvedActions" :displayTimes="displayTimes" :startTime="startTime" :endTime="endTime"
    :timeGridClass="timeGridClass" :timeGridContentClass="timeGridContentClass" :hourHeight="hourHeight"
    @dateIncremented="showNextCalendarIntervalPage" @dateDecremented="showPreviousCalendarIntervalPage"
    @displayTypeSelected="handleDisplayTypeSelected" @dateSelected="onDateSelected" @todayClicked="onDateSelected"
    @daySelected="selectDay" />

</template>

<script>
import { CALENDAR_DAILY, CALENDAR_MONTHLY, CALENDAR_WEEKLY, CALENDARS_DAY_TYPE, CALENDARS_MONTH_TYPE, CALENDARS_TYPES, CALENDARS_WEEK_TYPE, CALENDAR_DAY_KEYS } from '@/constants/calendars';
import PureCalendar from './PureCalendar.vue';
import moment from 'moment';


export default {

  name: "CalendarComponent",

  components: {
    PureCalendar
  },
  emits: ['onDateChanged', 'onClendarTypeChanged'],

  created() {

    if (this.startingDate) {
      this.selectedStartDate = moment(this.startingDate, this.dateFormat);
    }

    this.setUpDaysOfTheWeek();

    this.onDateSelected(this.selectedStartDate)

  },

  props: {
    displayTimes: { type: Boolean, default: false },
    startTime: { type: Number, default: 0 },
    endTime: { type: Number, default: 23 },
    timeGridClass: { type: [String, Array, Object], default: '' },
    timeGridContentClass: { type: [String, Array, Object], default: '' },
    hourHeight: { type: Number, default: 64 },
    startingDate: {
      type: String,
      required: false,
      default: moment().format('DD/MM/YYYY')
    },
    datesContent: {
      type: Array,
      required: false,
      default: Array.of()
    },
    isStrictMonth: {
      type: Boolean,
      required: false,
      default: false
    },
    /**
     * Default content to render for empty cells (days without specific datesContent).
     * Can be a Vue Component, a function returning content/component, or a template/string.
     */
    defaultContent: {
      type: [Object, Function, String],
      required: false,
      default: null
    },
    /**
     * Specifies which day is the first day of the week.
     * Accepts:
     * - Number: 0 (Sunday) to 6 (Saturday). Default is 0.
     * - String: 'Sunday'/'Sun', 'Monday'/'Mon', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'
     */
    firstDayOfWeek: {
      type: [Number, String],
      required: false,
      default: 0
    },
    /**
     * Optional custom label for empty cells.
     */
    defaultLabel: {
      type: String,
      required: false,
      default: null
    },
    /**
     * Actions to be displayed in the 3dots ContextMenu for a calendar cell.
     * The 3dots action button is displayed only if this list is provided and non-empty.
     */
    actions: {
      type: Array,
      required: false,
      default: () => []
    },
    /**
     * Alias for actions.
     */
    contextMenuActions: {
      type: Array,
      required: false,
      default: null
    }

  },

  data() {
    return {
      dateFormat: 'DD/MM/YYYY',

      selectedStartDate: moment(),

      headerConfig: {
        calendarTypes: CALENDARS_TYPES,
        defaultType: CALENDARS_MONTH_TYPE,
      },

      calendarContentConfig: {
        selectedCalendarComponent: CALENDAR_MONTHLY,
        calendarData: {},
      },

      selectedDay: null,
    }
  },

  computed: {
    resolvedActions() {
      if (Array.isArray(this.actions) && this.actions.length > 0) {
        return this.actions;
      }
      if (Array.isArray(this.contextMenuActions) && this.contextMenuActions.length > 0) {
        return this.contextMenuActions;
      }
      return [];
    },
    currentLocale() {
      if (!this.$i18n) return null;
      return typeof this.$i18n.locale === 'object' && this.$i18n.locale.value !== undefined
        ? this.$i18n.locale.value
        : this.$i18n.locale;
    },
    /**
     * Returns the numeric index (0=Sunday ... 6=Saturday) for the first day of the week.
     */
    normalizedFirstDayOfWeek() {
      if (typeof this.firstDayOfWeek === 'number') {
        return Math.max(0, Math.min(6, Math.floor(this.firstDayOfWeek)));
      }
      if (typeof this.firstDayOfWeek === 'string') {
        const input = this.firstDayOfWeek.trim().toLowerCase();

        // Direct numeric string check ('0'..'6')
        const parsedNum = parseInt(input, 10);
        if (!isNaN(parsedNum) && String(parsedNum) === input) {
          return Math.max(0, Math.min(6, parsedNum));
        }

        // Dynamically resolve against i18n translations in the active locale & standard day keys
        for (let i = 0; i < CALENDAR_DAY_KEYS.length; i++) {
          const key = CALENDAR_DAY_KEYS[i];
          if (input === key) return i;

          if (this.$t) {
            const translated = this.$t(`calendar.days.${key}`);
            if (translated && typeof translated === 'string') {
              if (input === translated.trim().toLowerCase()) {
                return i;
              }
            }
          }
        }

        // Fallback: Resolve via Moment's locale day parser
        const parsedMomentDay = moment().day(this.firstDayOfWeek);
        if (parsedMomentDay.isValid()) {
          return parsedMomentDay.day();
        }
      }
      return 0;
    }
  },

  methods: {

    getStartOfWeek(date, firstDay = this.normalizedFirstDayOfWeek) {
      const d = date.clone().startOf('day');
      const day = d.day(); // 0 to 6
      const diff = (day < firstDay ? 7 : 0) + day - firstDay;
      return d.subtract(diff, 'days');
    },

    getEndOfWeek(date, firstDay = this.normalizedFirstDayOfWeek) {
      const start = this.getStartOfWeek(date, firstDay);
      return start.clone().add(6, 'days').endOf('day');
    },

    getDayKey(momentDate) {
      return CALENDAR_DAY_KEYS[momentDate.day()];
    },

    formatDayName(momentDate) {
      const dayKey = this.getDayKey(momentDate);
      if (this.$t) {
        const translation = this.$t(`calendar.days.${dayKey}`);
        if (translation && !translation.startsWith('calendar.days.')) {
          return translation;
        }
      }
      return momentDate.format('ddd').toUpperCase();
    },

    setUpDaysOfTheWeek() {
      const startOfWeek = this.getStartOfWeek(moment(), this.normalizedFirstDayOfWeek);
      let daysOfWeek = [];
      for (let i = 0; i < 7; i++) {
        const day = startOfWeek.clone().add(i, 'days');
        daysOfWeek.push(this.formatDayName(day));
      }

      this.calendarContentConfig.calendarData.weekDays = daysOfWeek;
    },

    generateCalendarPage(from) {

      const currentDate = from.clone();

      let startOfCalendar = undefined;
      let endOfCalendar = undefined;

      if (this.headerConfig.defaultType == CALENDARS_MONTH_TYPE) {
        const startOfMonth = currentDate.clone().startOf('month');
        const endOfMonth = currentDate.clone().endOf('month');
        startOfCalendar = this.getStartOfWeek(startOfMonth, this.normalizedFirstDayOfWeek);
        endOfCalendar = this.getEndOfWeek(endOfMonth, this.normalizedFirstDayOfWeek);
      } else if (this.headerConfig.defaultType == CALENDARS_WEEK_TYPE) {
        startOfCalendar = this.getStartOfWeek(currentDate, this.normalizedFirstDayOfWeek);
        endOfCalendar = this.getEndOfWeek(currentDate, this.normalizedFirstDayOfWeek);
      } else {
        startOfCalendar = currentDate.clone().startOf('day');
        endOfCalendar = currentDate.clone().startOf('day');
      }

      if (this.headerConfig.defaultType == CALENDARS_DAY_TYPE) {
        this.headerConfig.startDate = currentDate.format('DD MMM YYYY');
        this.headerConfig.endDate = currentDate.format('DD MMM YYYY');
      } else if (this.isStrictMonth && this.headerConfig.defaultType == CALENDARS_MONTH_TYPE) {
        this.headerConfig.startDate = currentDate.clone().startOf('month').format('DD MMM YYYY');
        this.headerConfig.endDate = currentDate.clone().endOf('month').format('DD MMM YYYY');
      } else {
        this.headerConfig.startDate = startOfCalendar.format('DD MMM YYYY');
        this.headerConfig.endDate = endOfCalendar.format('DD MMM YYYY');
      }
      this.headerConfig.selectedYear = currentDate.format('YYYY');

      // Générer toutes les dates dans cette plage
      let calendarRange = [];
      let day = startOfCalendar.clone();
      const today = moment();
      for (day; day.isBefore(endOfCalendar) || day.isSame(endOfCalendar, 'day'); day.add(1, 'days')) {

        let dateContent = this.datesContent.find(dateContent => dateContent.date == day.format(this.dateFormat));

        let content = undefined;
        if (dateContent && dateContent.content !== undefined) {
          content = dateContent.content;
        } else if (this.defaultContent !== null && this.defaultContent !== undefined) {
          content = typeof this.defaultContent === 'function' ? this.defaultContent(day.clone()) : this.defaultContent;
        }

        // Check if the day is outside the current month (for monthly view)
        let isOutsideMonth = false;
        if (this.headerConfig.defaultType == CALENDARS_MONTH_TYPE) {
          isOutsideMonth = !day.isSame(currentDate, 'month');
        }

        let isEmpty = this.isStrictMonth && isOutsideMonth;
        let isToday = day.isSame(today, 'day');
        let dayType = (dateContent && dateContent.dayType) ? dateContent.dayType : null;

        let defaultLabelText = "NO EVENT";
        if (this.defaultLabel) {
          defaultLabelText = this.defaultLabel;
        } else if (this.$t) {
          const t = this.$t('calendar.noEvent');
          if (t && !t.startsWith('calendar.noEvent')) {
            defaultLabelText = t;
          }
        }

        let slots = (dateContent && Array.isArray(dateContent.slots))
          ? dateContent.slots
          : (dateContent && Array.isArray(dateContent.timeSlots) ? dateContent.timeSlots : []);

        let dayActions = (dateContent && Array.isArray(dateContent.actions))
          ? dateContent.actions
          : undefined;

        calendarRange.push(
          {
            date: day.format(this.dateFormat),
            number: day.format('DD'),
            day: this.formatDayName(day),
            name: this.formatDayName(day),
            label: defaultLabelText,
            disabled: true,
            content,
            slots,
            actions: dayActions,
            isEmpty,
            isToday,
            dayType,
            year: day.format('YYYY'),
          }
        );
      }

      this.calendarContentConfig
        .calendarData
        .calendars = this.chunkArray(calendarRange, 7);

    },

    chunkArray(array, size) {
      return array.reduce((acc, _, i) => {
        if (i % size === 0) acc.push(array.slice(i, i + size));
        return acc;
      }, []);
    },
    showNextCalendarIntervalPage() {
      let type = this.headerConfig.defaultType;
      let dateToGenerate = undefined;

      if (type == CALENDARS_MONTH_TYPE) {
        dateToGenerate = this.selectedStartDate.clone().startOf('month').add(1, 'months');
      } else if (type == CALENDARS_WEEK_TYPE) {
        dateToGenerate = this.getStartOfWeek(this.selectedStartDate, this.normalizedFirstDayOfWeek).add(1, 'weeks');
      } else {
        dateToGenerate = this.selectedStartDate.clone().startOf('day').add(1, 'days');
      }
      this.onDateSelected(dateToGenerate);
    },
    showPreviousCalendarIntervalPage() {
      let type = this.headerConfig.defaultType;

      let dateToGenerate = undefined;

      if (type == CALENDARS_MONTH_TYPE) {
        dateToGenerate = this.selectedStartDate.clone().startOf('month').add(-1, 'months');
      } else if (type == CALENDARS_WEEK_TYPE) {
        dateToGenerate = this.getStartOfWeek(this.selectedStartDate, this.normalizedFirstDayOfWeek).add(-1, 'weeks');
      } else {
        dateToGenerate = this.selectedStartDate.clone().startOf('day').add(-1, 'days');
      }

      this.onDateSelected(dateToGenerate);
    },

    getFirstAndLastCalendarDates() {
      let calendarGeneratedDates = this.calendarContentConfig
        .calendarData
        .calendars;

      let firstCalendarWeek = calendarGeneratedDates[0];
      let firstCalendarDate = firstCalendarWeek[0].date;

      let lastCalendarWeek = calendarGeneratedDates[calendarGeneratedDates.length - 1];
      let lastCalendarDate = lastCalendarWeek[lastCalendarWeek.length - 1].date;

      return { firstCalendarDate, lastCalendarDate }

    },
    handleDisplayTypeSelected(type) {
      this.headerConfig.defaultType = type;

      if (type == CALENDARS_MONTH_TYPE) {
        this.calendarContentConfig.selectedCalendarComponent = CALENDAR_MONTHLY;
      } else if (type == CALENDARS_WEEK_TYPE) {
        this.calendarContentConfig.selectedCalendarComponent = CALENDAR_WEEKLY;
      } else if (type == CALENDARS_DAY_TYPE) {
        this.calendarContentConfig.selectedCalendarComponent = CALENDAR_DAILY;
      }

      this.$emit("onClendarTypeChanged", this.calendarContentConfig.selectedCalendarComponent)

      this.onDateSelected(this.selectedStartDate);
    },

    onDateSelected(selectedDate) {
      this.selectedStartDate = moment(selectedDate);
      this.generateCalendarPage(this.selectedStartDate);
      this.$emit("onDateChanged", this.getFirstAndLastCalendarDates())

    },

    selectDay(selectedDay) {
      this.selectedDay = selectedDay;
    },


  },

  watch: {
    datesContent() {
      this.generateCalendarPage(this.selectedStartDate);
    },
    defaultContent() {
      this.generateCalendarPage(this.selectedStartDate);
    },
    firstDayOfWeek() {
      this.setUpDaysOfTheWeek();
      this.generateCalendarPage(this.selectedStartDate);
    },
    isStrictMonth() {
      this.generateCalendarPage(this.selectedStartDate);
    },
    startingDate(newVal) {
      if (newVal) {
        this.selectedStartDate = moment(newVal, this.dateFormat);
        this.generateCalendarPage(this.selectedStartDate);
      }
    },
    currentLocale(newLocale) {
      if (newLocale && typeof moment.locale === 'function') {
        moment.locale(newLocale);
      }
      this.setUpDaysOfTheWeek();
      this.generateCalendarPage(this.selectedStartDate);
    }
  },

}
</script>

<style lang="scss"></style>