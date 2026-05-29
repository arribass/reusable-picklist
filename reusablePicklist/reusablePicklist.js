import { LightningElement, api } from 'lwc';

export default class ReusablePicklist extends LightningElement {

    @api picklistLabel;
    @api value;

    options = [];
    _availableStr;

    @api
    set availableValues(val) {
        this._availableStr = Array.isArray(val) ? (val[0] ?? '') : (val ?? '');
        this.buildOptionsFromAvailable(this._availableStr);
    }

    get availableValues() {
        return this._availableStr;
    }

    buildOptionsFromAvailable(str) {

        const values = (str || '')
            .split(';')
            .map(s => s.trim())
            .filter(Boolean);

        this.options = values.map(v => ({
            label: v,
            value: v
        }));

        // 🚀 AUTO-SELECT si solo hay un valor
        if (values.length === 1) {
            this.value = values[0];
        }
    }

    handleChange(event) {
        this.value = event.detail.value;
    }
}