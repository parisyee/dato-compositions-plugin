import { useState, useEffect } from 'react';
import { Canvas, TextareaField } from 'datocms-react-ui';
import { RenderFieldExtensionCtx } from 'datocms-plugin-sdk';
import validateCompositionSource from '../validators/source-validator';

type PropTypes = {
  ctx: RenderFieldExtensionCtx;
};

export default function CompositionSourceValidator({ ctx }: PropTypes) {
  const initialSource = ctx.formValues['test_source'];
  const [value, setValue] = useState<string>(
    typeof initialSource === 'string'
      ? initialSource
      : initialSource
        ? JSON.stringify(initialSource)
        : ''
  );
  const [error, setError] = useState<string | null>(null);

  const validateJSON = (val: string) => {
    try {
      const validationResult = validateCompositionSource(JSON.parse(val));
      if (!validationResult.isValid) {
        setError(validationResult.error);
        return;
      }
    } catch (e) {
      setError('Invalid JSON');
      return;
    }

    setError(null);
  };

  const handleChange = (val: string) => {
    setValue(val);
    validateJSON(val);
  };


  // Sync value to ctx.setFieldValue only when error is null
  useEffect(() => {
    if (error === null) {
      ctx.setFieldValue('test_source', value);
    }
  }, [value, error, ctx]);

  return (
    <Canvas ctx={ctx}>
      <TextareaField
        id="composition-source"
        name="test_source"
        label="Composition Source JSON"
        hint="Edit the JSON source to see validation in action."
        value={value}
        onChange={handleChange}
        error={error}
      />
    </Canvas>
  );
}