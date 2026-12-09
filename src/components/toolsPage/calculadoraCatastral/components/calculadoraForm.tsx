import { MaterialIcon } from "../../../../fragments/materialIcon/MaterialIcon";
import { CALCULADORA_FIELDS } from "../const/calculadoraConst";
import type { CalculadoraFieldName, CalculadoraValues } from "../types/calculadoraTypes";

type CalculadoraFormProps = {
  values: CalculadoraValues;
  onChangeField: (field: CalculadoraFieldName, value: string) => void;
  onSubmit: () => void;
};

export const CalculadoraForm: React.FC<CalculadoraFormProps> = ({ values, onChangeField, onSubmit }) => (
  <form
    className="surface-panel space-y-4 p-5"
    onSubmit={(event) => {
      event.preventDefault();
      onSubmit();
    }}>
    <div className="grid gap-4 sm:grid-cols-2">
      {CALCULADORA_FIELDS.map((field) => (
        <div key={field.name} className={`space-y-1${field.fullWidth ? " sm:col-span-2" : ""}`}>
          <label htmlFor={field.name} className="label">
            <span className="label-text">{field.label}</span>
          </label>
          <input
            id={field.name}
            name={field.name}
            type={field.type}
            min="0"
            step="any"
            inputMode={field.inputMode}
            autoComplete="off"
            className="input input-bordered control-organic w-full"
            placeholder={field.placeholder}
            value={values[field.name]}
            onChange={(event) => onChangeField(field.name, event.target.value)}
          />
        </div>
      ))}
    </div>
    <div className="flex justify-end border-t border-base-content/10 pt-4">
      <button type="submit" className="btn btn-primary py-5">
        <MaterialIcon icon="calculate" className="mr-1 text-base" />
        Calcular
      </button>
    </div>
  </form>
);
