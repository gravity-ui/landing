GRAVITY_TRANSLATION_BLOCK_0_END

이것은 토스트라고도 알려진 조정 가능한 알림을 위한 컴포넌트입니다.

## Toaster 사용하기

애플리케이션에서 토스트를 표시하려면 애플리케이션을 `ToasterProvider`로 감싸야 합니다.

```jsx
import {Toaster, ToasterComponent, ToasterProvider} from '@gravity-ui/uikit';

const toaster = new Toaster();

const root = ReactDOMClient.createRoot(document.getElementById('root'));
root.render(
  <ToasterProvider toaster={toaster}>
    <App />
    <ToasterComponent className="optional additional classes" />
  </ToasterProvider>,
);
```

여기서 `toaster`는 모든 토스트를 포함하는 상태를 보유하고 `useToaster` 훅 및 `withToaster` HOC에서 내부적으로 사용되는 클래스의 인스턴스입니다.

하지만 애플리케이션의 다른 부분(React 외부)에서도 `toaster`를 직접 사용할 수 있습니다.

```js
toaster.add({
  title: 'Toaster is here',
});
```

모든 토스트를 화면의 동일한 컨테이너에 표시하려면 React 내부 및 외부에서 동일한 `Toaster` 인스턴스를 사용해야 합니다.
이 로직을 직접 구현하거나 `toaster-singleton` 모듈에서 미리 준비된 인스턴스를 가져올 수 있습니다.

```js
import {toaster} from '@gravity-ui/uikit/toaster-singleton';
```

## `useToaster` 사용하기

앱 컴포넌트에서 `useToaster` 훅을 사용하여 토스트를 표시할 수 있습니다.

```jsx
import {useToaster} from '@gravity-ui/uikit';
import {useEffect} from 'react';

export function FoobarComponent() {
  const {add} = useToaster();

  useEffect(() => {
    add({
      title: 'Toaster is here',
    });
  }, []);

  return null;
}
```

이 훅은 `add`, `update`, `remove`, `removeAll` 메서드를 반환합니다(자세한 내용은 아래 참조).

## HOC로서의 `Toaster` 사용하기

클래스 컴포넌트의 경우 `withToaster` HOC를 사용할 수 있으며, 이 HOC는 컴포넌트에 `toaster` 속성을 주입합니다.

```jsx
import {Component} from 'react';
import {withToaster} from '@gravity-ui/uikit';

class FoobarComponent extends Component {
  render() {
    this.props.toaster.add({});
  }
}

const FoobarWithToaster = withToaster()(FoobarComponent);
```

## 속성

이것은 `ToasterComponent` 컴포넌트의 속성입니다.

| 이름      | 설명                                         |   타입    | 기본값 |
| :-------- | :------------------------------------------- | :-------: | :-----: |
| className | 컴포넌트 컨테이너에 추가할 사용자 정의 클래스 이름 | `string`  |         |
| mobile    | 모바일/데스크톱 보기를 관리하는 구성         | `boolean` |         |
| hasPortal | 활성화 시 토스트를 `Portal` 내부에 렌더링합니다 | `boolean` | `true`  |

## 생성자 인수

| 매개변수 | 타입     | 기본값    | 설명                                         |
| :-------- | :------- | :-------- | :------------------------------------------- |
| className | `string` | `undefined` | 컴포넌트 컨테이너에 추가할 사용자 정의 클래스 이름 |
| mobile    | `boolean` | `false`     | 모바일/데스크톱 보기를 관리하는 구성         |

## 메서드

| 메서드 이름                   | 매개변수             | 설명                                                                                                                             |
| :---------------------------- | :------------------- | :------------------------------------------------------------------------------------------------------------------------------- |
| add(toastOptions)             | `Object`             | 새 알림을 생성합니다.                                                                                                            |
| remove(name)                  | `string`             | 기존 알림을 수동으로 삭제합니다.                                                                                                 |
| removeAll()                   |                      | 모든 기존 알림을 삭제합니다.                                                                                                     |
| update(name, overrideOptions) | `string`, `Object` | 이미 렌더링된 알림 콘텐츠를 변경합니다. `overrideOptions`에서 `title`, `type`, `content`, `actions` 필드는 선택 사항입니다. |
| has(name)                     | `string`             | 표시된 알림 목록에서 특정 이름의 토스트가 있는지 확인합니다.                                                                      |

## `add`에 대한 추가 정보

`add`는 진행 중인 알림 세부 정보가 포함된 `toastOptions` 인수를 받습니다.

| 매개변수 | 유형 | 필수 | 기본값 | 설명 |
| :---------- | :-------------------------------------- | :------- | :---------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| name | `string` | 예 | | 고유 알림 이름. 동일한 이름의 알림은 하나로 축소됩니다. |
| title | `string` |  |  | 알림 제목 |
| className | `string` |  |  | CSS 클래스 |
| autoHiding | `number` 또는 `false` |  | 5000 | 알림 숨김 지연 시간(밀리초). 시간 초과 후 토스트 숨김을 비활성화하려면 `false`를 사용하세요. |
| content | `node` |  | `undefined` | 알림 내용. [렌더링 가능한 모든 것: 숫자, 문자열, 요소 또는 배열](https://reactjs.org/docs/typechecking-with-proptypes.html#proptypes)이 될 수 있습니다. |
| theme | `string` |  | `"normal"` | 알림 테마. 가능한 값은 `"normal"`, `"info"`, `"success"`, `"warning"`, `danger`, `"utility"`입니다. `theme`이 `"normal"`이 아닌 다른 값으로 설정되면 아이콘이 알림 제목에 추가됩니다. _기본적으로 아이콘은 없습니다._ |
| isClosable | `boolean` |  | `true` | 사용자가 알림을 닫을 수 있도록 하는 X 아이콘의 가시성을 관리하는 구성입니다. |
| actions | `ToastAction[] \| () => ReactElement` |  | `undefined` | `content` 뒤에 표시되는 [액션](./types.ts#L9) 배열 또는 필요한 액션을 반환하는 콜백입니다. |
| renderIcon | `(toastProps: ToastProps) => ReactNode` |  | `undefined` | 토스트 아이콘을 사용자 정의하는 데 사용됩니다. 기본적으로 유형 기반 동작이 사용됩니다. |
GRAVITY_TRANSLATION_BLOCK_1_END

모든 `action`은 다음 매개변수를 가진 객체입니다.

| 매개변수        | 타입                                           | 필수 | 기본값   | 설명                                                                 |
| :--------------- | :--------------------------------------------- | :--- | :------- | :------------------------------------------------------------------- |
| label            | `string`                                       | 예   |          | 액션 설명                                                            |
| onClick          | `() => void`                                   | 예   |          | 액션 클릭 핸들러                                                     |
| view             | [`ButtonView`](../Button/README.md#properties) |      | `outlined` | 액션 모양, `<Button/>`의 `view`와 동일                               |
| removeAfterClick | `boolean`                                      |      | `true`   | 액션 클릭 후 알림 닫기 활성화 또는 비활성화                          |

## CSS API

| 이름                       | 설명        |
| :------------------------- | :---------- |
| `--g-toaster-width`        | 컨테이너 너비 |
| `--g-toaster-item-padding` | 아이템 패딩 |
| `--g-toaster-item-gap`     | 아이템 간격 |