import React, {Component} from 'react';

class UpdateContent extends Component {
    constructor(props) {
        super(props);
        this.state = {
            title: this.props.data.title
        };
    }

    render(){
        console.log('ReadContent render');
        console.log(this.props.data);
        return(
            <article>
                <h2>Update</h2>
                <form action='create process' method='post'
                onSubmit={function(e){
                    e.preventDefault();
                    this.props.onSubmit(
                        e.target.title.value,
                        e.target.desc.value
                    )
                    // debugger;
                    // alert('submit!!');
                }.bind(this)}
                >
                    <p><input
                        type='input'
                        name='title'
                    placeholder='title'
                        value = {this.props.data.title}
                        onChange={function(e){
                            console.log(e.target.value);
                            this.setState({title:e.target.value});
                        }.bind(this)}

                    ></input>
                    </p>
                    <p>
                        <textarea name='desc'
                                  placeholder='description'></textarea>
                    </p>
                    <p>
                        <input type='submit'></input>
                    </p>

                </form>

                {/* <h2>HTML</h2>
        HTML is HyperText Markup Language. */}
            </article>
        );
    }
}

export default UpdateContent;