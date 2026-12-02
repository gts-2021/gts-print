import { mount } from '@vue/test-utils';
import CalendarComponent from '../CalendarComponent.vue';
import moment from 'moment';
import { defineComponent, markRaw } from 'vue';

// Mock icons if needed
jest.mock('@/assets/icons/MenuIcon.vue', () => ({ template: '<div>MenuIcon</div>' }));
jest.mock('maska/vue', () => ({ vMaska: {} }), { virtual: true });

describe('CalendarComponent.vue', () => {
  it('preserves legacy views by default and leaves month unchanged with displayTimes', async () => {
    const wrapper = mount(CalendarComponent);
    wrapper.vm.handleDisplayTypeSelected('Week');
    await wrapper.vm.$nextTick();
    expect(wrapper.find('.gts-print-calendar-weekly-container').exists()).toBe(true);
    expect(wrapper.find('.gts-time-grid').exists()).toBe(false);
    await wrapper.setProps({ displayTimes: true });
    expect(wrapper.findAll('.gts-time-grid-hour')).toHaveLength(23);
    expect(wrapper.findAll('.gts-time-grid-day')).toHaveLength(7);
    wrapper.vm.handleDisplayTypeSelected('Month');
    await wrapper.vm.$nextTick();
    expect(wrapper.find('.gts-print-calendar-monthly').exists()).toBe(true);
    expect(wrapper.find('.gts-time-grid').exists()).toBe(false);
  });

  it('renders a reactive daily range and passes layout context to consumer content once', async () => {
    const content = markRaw(defineComponent({
      props: ['day', 'startTime', 'endTime', 'hourHeight'],
      template: '<div class="hourly-consumer">{{ day.date }} {{ startTime }} {{ endTime }} {{ hourHeight }}</div>',
    }));
    const wrapper = mount(CalendarComponent, {
      props: { startingDate: '15/05/2026', displayTimes: true, startTime: 8, endTime: 17,
        datesContent: [{ date: '15/05/2026', content }] },
    });
    wrapper.vm.handleDisplayTypeSelected('Day');
    await wrapper.vm.$nextTick();
    expect(wrapper.findAll('.gts-time-grid-hour')).toHaveLength(9);
    expect(wrapper.find('.gts-time-grid-corner').text()).toBe('08:00 – 17:00');
    expect(wrapper.findAll('.hourly-consumer')).toHaveLength(1);
    expect(wrapper.find('.hourly-consumer').text()).toBe('15/05/2026 8 17 64');
    await wrapper.setProps({ startTime: 12, endTime: 12 });
    expect(wrapper.findAll('.gts-time-grid-hour')).toHaveLength(0);
    await wrapper.setProps({ startTime: 18, endTime: 8 });
    expect(wrapper.findAll('.gts-time-grid-hour')).toHaveLength(23);
    await wrapper.setProps({ displayTimes: false });
    expect(wrapper.find('.gts-print-calendar-daily-container').exists()).toBe(true);
  });

  const todayStr = moment().format('DD/MM/YYYY');

  const dummyContent = [
    { date: todayStr, content: markRaw(defineComponent({ template: '<div>Today Event</div>' })) },
    { date: '12/03/2025', dayType: 'Holiday', content: markRaw(defineComponent({ template: '<div>Holiday Event</div>' })) }
  ];

  it('renders calendar component with full year format in header range', () => {
    const wrapper = mount(CalendarComponent, {
      props: { startingDate: '15/05/2026', datesContent: dummyContent }
    });

    const headerText = wrapper.find('.gts-calendar-header-date-text');
    expect(headerText.exists()).toBe(true);
    expect(headerText.text()).toContain('2026');
  });

  it('highlights Today cell with today class and renders title attribute with complete date', () => {
    const wrapper = mount(CalendarComponent, {
      props: { startingDate: todayStr, datesContent: dummyContent }
    });

    const todayCell = wrapper.find('.gts-today-cell');
    expect(todayCell.exists()).toBe(true);

    const todayMark = wrapper.find('.gts-today-mark');
    expect(todayMark.exists()).toBe(true);

    const dayNumber = wrapper.find('.gts-print-calendar-header-day.today');
    expect(dayNumber.attributes('title')).toBe(todayStr);
  });

  it('renders Day Type badges when explicit dayType is provided', () => {
    const wrapper = mount(CalendarComponent, {
      props: { startingDate: '12/03/2025', datesContent: dummyContent }
    });

    const dayTypeBadge = wrapper.find('.gts-daytype-badge');
    expect(dayTypeBadge.exists()).toBe(true);
    expect(dayTypeBadge.text()).toBe('Holiday');
  });

  it('switches to Day view when Day button is clicked in header', async () => {
    const wrapper = mount(CalendarComponent, {
      props: { startingDate: '15/05/2026', datesContent: dummyContent }
    });

    const typeSpans = wrapper.findAll('.gts-print-calendar-header-types span');
    const dayButton = typeSpans.find(span => span.text().trim() === 'Day');
    expect(dayButton).toBeDefined();

    await dayButton.trigger('click');

    const dailyContainer = wrapper.find('.gts-print-calendar-daily-container');
    expect(dailyContainer.exists()).toBe(true);
  });

  it('renders defaultContent for empty cells when provided', () => {
    const defaultComp = markRaw(defineComponent({
      props: ['day'],
      template: '<div class="custom-default-cell">Default Empty Slot: {{ day ? day.number : "" }}</div>'
    }));

    const wrapper = mount(CalendarComponent, {
      props: {
        startingDate: '15/05/2026',
        datesContent: dummyContent,
        defaultContent: defaultComp
      }
    });

    const defaultCells = wrapper.findAll('.custom-default-cell');
    expect(defaultCells.length).toBeGreaterThan(0);
  });

  it('correctly configures firstDayOfWeek with Monday as week start', async () => {
    const wrapper = mount(CalendarComponent, {
      props: {
        startingDate: '15/05/2026',
        firstDayOfWeek: 'Monday'
      }
    });

    const weekDays = wrapper.vm.calendarContentConfig.calendarData.weekDays;
    expect(weekDays[0]).toBe('MON');
    expect(weekDays[6]).toBe('SUN');

    // Test dynamic update of firstDayOfWeek prop
    await wrapper.setProps({ firstDayOfWeek: 'Sunday' });
    expect(wrapper.vm.calendarContentConfig.calendarData.weekDays[0]).toBe('SUN');
    expect(wrapper.vm.calendarContentConfig.calendarData.weekDays[6]).toBe('SAT');

    await wrapper.setProps({ firstDayOfWeek: 6 }); // Saturday
    expect(wrapper.vm.calendarContentConfig.calendarData.weekDays[0]).toBe('SAT');
    expect(wrapper.vm.calendarContentConfig.calendarData.weekDays[6]).toBe('FRI');
  });

  it('supports i18n translations for view types and today button', () => {
    const translations = {
      'calendar.today': "Aujourd'hui",
      'calendar.types.month': 'Mois',
      'calendar.types.week': 'Semaine',
      'calendar.types.day': 'Jour',
      'calendar.days.mon': 'LUN',
      'calendar.days.sun': 'DIM',
      'calendar.noEvent': 'Aucun événement'
    };

    const wrapper = mount(CalendarComponent, {
      props: {
        startingDate: '15/05/2026',
        firstDayOfWeek: 1
      },
      global: {
        mocks: {
          $t: (key) => translations[key] || key
        }
      }
    });

    const todayButton = wrapper.find('.gts-today-button');
    expect(todayButton.text()).toContain("Aujourd'hui");

    const headerTypes = wrapper.findAll('.gts-print-calendar-header-types span');
    expect(headerTypes[0].text()).toContain('Mois');
    expect(headerTypes[1].text()).toContain('Semaine');
    expect(headerTypes[2].text()).toContain('Jour');

    const weekDays = wrapper.vm.calendarContentConfig.calendarData.weekDays;
    expect(weekDays[0]).toBe('LUN');
  });

  it('supports Arabic translations for calendar views, days and today button', () => {
    const arabicTranslations = {
      'calendar.today': 'اليوم',
      'calendar.types.month': 'شهر',
      'calendar.types.week': 'أسبوع',
      'calendar.types.day': 'يوم',
      'calendar.days.sat': 'السبت',
      'calendar.days.sun': 'الأحد',
      'calendar.noEvent': 'لا توجد أحداث'
    };

    const wrapper = mount(CalendarComponent, {
      props: {
        startingDate: '15/05/2026',
        firstDayOfWeek: 'السبت'
      },
      global: {
        mocks: {
          $t: (key) => arabicTranslations[key] || key
        }
      }
    });

    const todayButton = wrapper.find('.gts-today-button');
    expect(todayButton.text()).toContain('اليوم');

    const headerTypes = wrapper.findAll('.gts-print-calendar-header-types span');
    expect(headerTypes[0].text()).toContain('شهر');
    expect(headerTypes[1].text()).toContain('أسبوع');
    expect(headerTypes[2].text()).toContain('يوم');

    const weekDays = wrapper.vm.calendarContentConfig.calendarData.weekDays;
    expect(weekDays[0]).toBe('السبت');
  });

  it('does not render 3-dots action button when no actions are provided', () => {
    const wrapper = mount(CalendarComponent, {
      props: {
        startingDate: '15/05/2026',
        datesContent: dummyContent,
        actions: []
      }
    });

    const actionIcons = wrapper.findAll('.gts-print-calendar-content-actions-icon');
    expect(actionIcons).toHaveLength(0);
  });

  it('renders 3-dots action button when actions are provided', () => {
    const wrapper = mount(CalendarComponent, {
      props: {
        startingDate: '15/05/2026',
        datesContent: dummyContent,
        actions: [
          { title: 'Edit' },
          { title: 'Delete' }
        ]
      }
    });

    const actionIcons = wrapper.findAll('.gts-print-calendar-content-actions-icon');
    expect(actionIcons.length).toBeGreaterThan(0);
  });

  it('toggles ContextMenu when 3-dots action button is clicked', async () => {
    const onEdit = jest.fn();
    const wrapper = mount(CalendarComponent, {
      props: {
        startingDate: '15/05/2026',
        datesContent: dummyContent,
        actions: [
          { title: 'Edit Event', onClick: onEdit },
          { title: 'Delete Event' }
        ]
      }
    });

    const actionIcon = wrapper.find('.gts-print-calendar-content-actions-icon');
    expect(actionIcon.exists()).toBe(true);

    // Context menu should initially not be visible
    expect(wrapper.find('.gts-context-menu').exists()).toBe(false);

    // Click 3-dots button to open ContextMenu
    await actionIcon.trigger('click');
    expect(wrapper.find('.gts-context-menu').exists()).toBe(true);

    // Click the Edit action item
    const menuItems = wrapper.findAll('.gts-context-menu-item');
    expect(menuItems.length).toBe(2);
    expect(menuItems[0].text()).toContain('Edit Event');

    await menuItems[0].trigger('click');
    expect(onEdit).toHaveBeenCalledTimes(1);
    // The handler should receive the clicked day object as the first parameter
    expect(onEdit.mock.calls[0][0]).toBeDefined();
    expect(onEdit.mock.calls[0][0].date).toBeDefined();
  });

  it('renders and triggers 3-dots action button in CalendarTimeGrid when displayTimes is true (Week and Day views)', async () => {
    const onEdit = jest.fn();
    const onDaySpecific = jest.fn();
    const wrapper = mount(CalendarComponent, {
      props: {
        startingDate: '15/05/2026',
        displayTimes: true,
        startTime: 8,
        endTime: 18,
        datesContent: [
          {
            date: '15/05/2026',
            actions: [{ title: 'Special Day Action', onClick: onDaySpecific }],
          },
        ],
        actions: [
          { title: 'Edit Event', onClick: onEdit },
          { title: 'Delete Event' },
        ],
      },
    });

    // Switch to Week view with displayTimes=true
    wrapper.vm.handleDisplayTypeSelected('Week');
    await wrapper.vm.$nextTick();

    expect(wrapper.find('.gts-time-grid').exists()).toBe(true);
    const weekActionIcons = wrapper.findAll('.gts-print-calendar-content-actions-icon');
    expect(weekActionIcons).toHaveLength(7);

    // Click first day's action button and trigger global action
    await weekActionIcons[0].trigger('click');
    expect(wrapper.find('.gts-context-menu').exists()).toBe(true);
    await wrapper.find('.gts-context-menu-item').trigger('click');
    expect(onEdit).toHaveBeenCalledTimes(1);
    expect(onEdit.mock.calls[0][0].date).toBeDefined();

    // Switch to Day view with displayTimes=true (15/05/2026 has per-day action)
    wrapper.vm.handleDisplayTypeSelected('Day');
    await wrapper.vm.$nextTick();

    const dayActionIcons = wrapper.findAll('.gts-print-calendar-content-actions-icon');
    expect(dayActionIcons).toHaveLength(1);

    await dayActionIcons[0].trigger('click');
    const dayMenuItems = wrapper.findAll('.gts-context-menu-item');
    expect(dayMenuItems).toHaveLength(1);
    expect(dayMenuItems[0].text()).toContain('Special Day Action');

    await dayMenuItems[0].trigger('click');
    expect(onDaySpecific).toHaveBeenCalledTimes(1);
    expect(onDaySpecific.mock.calls[0][0].date).toBe('15/05/2026');
  });
});

